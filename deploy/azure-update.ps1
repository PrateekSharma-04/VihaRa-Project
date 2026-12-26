# Point the VihaRa API at a new image and show the result.
# Usage:  .\deploy\azure-update.ps1               (the latest tag)
#         .\deploy\azure-update.ps1 -Tag 3055b97  (a commit SHA)

param(
    [string]$Tag = "latest"
)

$ErrorActionPreference = "Stop"

$ResourceGroup = "vihara-rg"
$AppName       = "vihara-api"
$ImageName     = "ghcr.io/prateeksharma-04/vihara-api"

$image = "${ImageName}:$Tag"

# A new revision suffix forces a new revision, so a moving tag such as "latest" is pulled again
$suffix = "r" + (Get-Date -Format "yyMMddHHmmss")

Write-Host "Updating $AppName to $image..." -ForegroundColor Cyan
& az containerapp update --name $AppName --resource-group $ResourceGroup `
    --image $image --revision-suffix $suffix --only-show-errors --output none
if ($LASTEXITCODE -ne 0) { throw "az containerapp update failed (exit code $LASTEXITCODE)" }

$fqdn = & az containerapp show --name $AppName --resource-group $ResourceGroup `
    --query "properties.configuration.ingress.fqdn" --output tsv
Write-Host ""
Write-Host "Public URL: https://$fqdn" -ForegroundColor Green

Write-Host "Latest revision:" -ForegroundColor Cyan
$latest = & az containerapp show --name $AppName --resource-group $ResourceGroup `
    --query "properties.latestRevisionName" --output tsv
& az containerapp revision show --name $AppName --resource-group $ResourceGroup `
    --revision $latest `
    --query "{revision:name, active:properties.active, health:properties.healthState, running:properties.runningState, created:properties.createdTime}" `
    --output table

# ---- Rolling back ----
# List revisions, newest first:
#   az containerapp revision list --name vihara-api --resource-group vihara-rg `
#       --query "reverse(sort_by([], &properties.createdTime))[].{name:name, active:properties.active, created:properties.createdTime, image:properties.template.containers[0].image}" --output table
# Easiest rollback: run this script again with the tag of an older commit.
#   .\deploy\azure-update.ps1 -Tag <older-sha>
# The app runs in single-revision mode, so older revisions are not kept active: roll back by deploying the older image tag.
