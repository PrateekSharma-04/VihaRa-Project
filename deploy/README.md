# Deploy scripts

PowerShell scripts for running the API on Azure Container Apps. You run them yourself: nothing in this repo deploys on its own. The pictures in the GitHub workflow only build and publish the image. See [docs/deployment.md](../docs/deployment.md) for the whole picture.

## Prerequisites

- An Azure subscription and the [Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli), signed in with `az login`.
- The image `ghcr.io/prateeksharma-04/vihara-api` published by the `Docker image` workflow (it runs on pushes to `main` that change `server/`, or by hand under Actions).
- The GitHub package set to **public** (GitHub > your profile > Packages > vihara-api > Package settings). The scripts give Azure no registry login, so a private package cannot be pulled.
- A MongoDB Atlas connection string for the `vihara` database. Have it ready to paste: the script asks for it and hides what you type.

## Order of operations

1. Push to `main` and wait for the `Docker image` workflow to finish.
2. `az login`, then from the repository root: `.\deploy\azure-setup.ps1`. It shows the active subscription and waits for Enter before it changes anything.
3. Open the URL it prints: `/api/health` and `/api/districts`.
4. Set `VITE_API_URL` in Vercel to that URL plus `/api`, and redeploy the site.
5. Later releases: `.\deploy\azure-update.ps1` (or `-Tag <commit-sha>`).

`azure-setup.ps1` can be run again. Existing resources are reported and kept, and the probes and settings are applied again. Press Enter at the connection string prompt to keep the stored one.

About the connection string: it is read as a secure string, held in memory, passed to `az` as a Container Apps secret and cleared at the end. It is not printed or written to a file. It does appear in the argument list of the `az` process for a moment, which anyone logged in to this PC could see.

## Logs

```powershell
az containerapp logs show --name vihara-api --resource-group vihara-rg --follow
```

Add `--type system` for start-up and probe events.

## Stop the app

Scale-to-zero already stops charges while nobody is using it. To take it offline sooner:

```powershell
az containerapp ingress disable --name vihara-api --resource-group vihara-rg
```

(`az containerapp ingress enable --type external --target-port 4000` turns it back on.)

## Remove everything

Deleting the resource group removes everything in it: the app, the environment and its log workspace.

```powershell
az group delete --name vihara-rg
```
