# One-time setup of the VihaRa API on Azure Container Apps. Safe to run again.
# Run in PowerShell after `az login`. See deploy/README.md.

$ErrorActionPreference = "Stop"

# ---- Settings ----
$ResourceGroup = "vihara-rg"
$Location      = "centralindia"
$EnvName       = "vihara-env"
$AppName       = "vihara-api"
$Image         = "ghcr.io/prateeksharma-04/vihara-api:latest"
$Port          = 4000
# The site allowed to call the API. The server reads this as CLIENT_ORIGINS.
$ClientOrigins = "https://viha-ra-project.vercel.app"
$SecretName    = "mongodb-uri"

# ---- Helpers ----
# Runs an az command and stops the script if it fails (PowerShell 5.1 does not do this by itself)
function Invoke-Az {
    & az @args
    if ($LASTEXITCODE -ne 0) { throw "az $($args[0..2] -join ' ') failed (exit code $LASTEXITCODE)" }
}

# On Windows, az is az.cmd (a batch file). Windows PowerShell 5.1 passes an argument without spaces
# unquoted, so cmd.exe would treat & | < > in a secret as operators and cut it off. Wrapping the value
# in literal double quotes makes cmd.exe read it as one piece, and az receives it without the quotes.
# PowerShell 7 hands .cmd files the same literal quotes through unchanged.
function ConvertTo-AzArg([string]$Value) {
    if ($env:OS -ne "Windows_NT") { return $Value }
    if ($Value.Contains('"')) { throw "A value passed to az must not contain a double quote." }
    return '"' + $Value + '"'
}

# True when an az "show" command finds the resource
function Test-AzResource {
    $previous = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    try {
        & az @args --only-show-errors --output none 2>$null
        return ($LASTEXITCODE -eq 0)
    }
    finally { $ErrorActionPreference = $previous }
}

# ---- Check the subscription ----
Write-Host "Active Azure subscription:" -ForegroundColor Cyan
Invoke-Az account show --query "{name:name, id:id, user:user.name}" --output table
Read-Host "Press Enter to continue with this subscription, or Ctrl+C to stop"

# ---- Providers and CLI extension ----
Write-Host "Registering providers (can take a few minutes the first time)..." -ForegroundColor Cyan
Invoke-Az provider register --namespace Microsoft.App --wait
Invoke-Az provider register --namespace Microsoft.OperationalInsights --wait

Write-Host "Adding or upgrading the containerapp CLI extension..." -ForegroundColor Cyan
Invoke-Az extension add --name containerapp --upgrade --only-show-errors

# ---- Resource group ----
if (Test-AzResource group show --name $ResourceGroup) {
    Write-Host "Resource group $ResourceGroup already exists, continuing." -ForegroundColor Yellow
}
else {
    Write-Host "Creating resource group $ResourceGroup..." -ForegroundColor Cyan
    Invoke-Az group create --name $ResourceGroup --location $Location --output none
}

# ---- Container Apps environment (consumption plan only) ----
if (Test-AzResource containerapp env show --name $EnvName --resource-group $ResourceGroup) {
    Write-Host "Environment $EnvName already exists, continuing." -ForegroundColor Yellow
}
else {
    Write-Host "Creating environment $EnvName..." -ForegroundColor Cyan
    Invoke-Az containerapp env create --name $EnvName --resource-group $ResourceGroup `
        --location $Location --enable-workload-profiles false --only-show-errors --output none
}

# ---- Database connection string (read at run time, kept in memory only) ----
$AppExists = Test-AzResource containerapp show --name $AppName --resource-group $ResourceGroup
if ($AppExists) {
    Write-Host "Paste the MongoDB connection string, or press Enter to keep the one already stored:" -ForegroundColor Cyan
}
else {
    Write-Host "Paste the MongoDB connection string (input is hidden):" -ForegroundColor Cyan
}
$secure = Read-Host -AsSecureString
$plain = $null

try {
    if ($secure.Length -gt 0) {
        $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
        try { $plain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr) }
        finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
        if ($plain -notmatch "^mongodb(\+srv)?://") { throw "That does not look like a MongoDB connection string." }
    }
    elseif (-not $AppExists) {
        throw "A connection string is needed to create the app."
    }

    # ---- Container app ----
    if (-not $AppExists) {
        Write-Host "Creating container app $AppName..." -ForegroundColor Cyan
        Invoke-Az containerapp create --name $AppName --resource-group $ResourceGroup `
            --environment $EnvName --image $Image `
            --ingress external --target-port $Port `
            --min-replicas 0 --max-replicas 1 --cpu 0.25 --memory 0.5Gi `
            --secrets (ConvertTo-AzArg "$SecretName=$plain") `
            --env-vars "NODE_ENV=production" "PORT=$Port" "CLIENT_ORIGINS=$ClientOrigins" "MONGODB_URI=secretref:$SecretName" `
            --only-show-errors --output none
    }
    elseif ($plain) {
        Write-Host "App $AppName already exists. Updating the stored connection string." -ForegroundColor Yellow
        Invoke-Az containerapp secret set --name $AppName --resource-group $ResourceGroup `
            --secrets (ConvertTo-AzArg "$SecretName=$plain") --only-show-errors --output none
    }
    else {
        Write-Host "App $AppName already exists. Keeping the stored connection string." -ForegroundColor Yellow
    }
}
finally {
    # Clear the secret from memory
    $plain = $null
    $secure.Dispose()
    [GC]::Collect()
}

# ---- Probes (the CLI flags do not cover them, so apply a YAML update) ----
# The update replaces the whole container definition, so image, resources and env are repeated here.
# The file holds no secret: the connection string is referenced by name.
$yaml = @"
properties:
  template:
    containers:
      - name: $AppName
        image: $Image
        resources:
          cpu: 0.25
          memory: 0.5Gi
        env:
          - name: NODE_ENV
            value: production
          - name: PORT
            value: "$Port"
          - name: CLIENT_ORIGINS
            value: $ClientOrigins
          - name: MONGODB_URI
            secretRef: $SecretName
        probes:
          - type: Liveness
            httpGet:
              path: /api/health
              port: $Port
            initialDelaySeconds: 15
            periodSeconds: 30
            timeoutSeconds: 3
            failureThreshold: 3
          - type: Readiness
            httpGet:
              path: /api/health
              port: $Port
            initialDelaySeconds: 5
            periodSeconds: 10
            timeoutSeconds: 3
            failureThreshold: 3
    scale:
      minReplicas: 0
      maxReplicas: 1
"@

$yamlPath = Join-Path ([IO.Path]::GetTempPath()) "vihara-probes-$([guid]::NewGuid().ToString('N')).yaml"
try {
    [IO.File]::WriteAllText($yamlPath, $yaml, (New-Object Text.UTF8Encoding($false)))
    Write-Host "Applying probes on /api/health..." -ForegroundColor Cyan
    Invoke-Az containerapp update --name $AppName --resource-group $ResourceGroup `
        --yaml $yamlPath --only-show-errors --output none
}
finally {
    Remove-Item -Path $yamlPath -Force -ErrorAction SilentlyContinue
}

# ---- Done ----
$fqdn = & az containerapp show --name $AppName --resource-group $ResourceGroup `
    --query "properties.configuration.ingress.fqdn" --output tsv
if ($LASTEXITCODE -ne 0) { throw "Could not read the app address." }

Write-Host ""
Write-Host "Done. Public URL: https://$fqdn" -ForegroundColor Green
Write-Host "Next checks (the first one after a quiet period takes a few seconds):"
Write-Host "  https://$fqdn/api/health     -> expect status ok and db up"
Write-Host "  https://$fqdn/api/districts  -> expect the list of districts"
Write-Host "Then set VITE_API_URL=https://$fqdn/api in Vercel and redeploy the site."
