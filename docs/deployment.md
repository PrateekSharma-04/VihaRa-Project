# Deployment

Nothing here is deployed yet. This is the plan and the scripts to carry it out.

## How it fits together

- The website (`client/`) is a static Vite build on Vercel.
- The API (`server/`) runs as a container on Azure Container Apps, in the consumption plan.
- The data lives in MongoDB Atlas (free tier). Only the API talks to it.
- GitHub Actions tests the code and publishes the API image to `ghcr.io/prateeksharma-04/vihara-api`. It does not deploy.
- Azure pulls that image. You start a deploy yourself with the scripts in `deploy/`.
- If the API is down, the website falls back to the content bundled with it.

## Environment variables

| Name | Set where | Notes |
|---|---|---|
| `MONGODB_URI` | Azure Container App (as a secret) | Asked for by `azure-setup.ps1`, never stored in the repo |
| `CLIENT_ORIGINS` | Azure Container App | The website address, for example the Vercel URL. Empty in production means no cross-origin access |
| `NODE_ENV` | Azure Container App, and the Dockerfile | `production` |
| `PORT` | Azure Container App | `4000` |
| `LOG_LEVEL` | Optional, Azure Container App | Defaults to `info` |
| `DNS_SERVERS` | Local `server/.env` only | Not needed in the container |
| `VITE_API_URL` | Vercel | The Container App URL plus `/api` |

## First-time setup

1. Push to `main`. The `Docker image` workflow publishes the image. Make the package public in GitHub (see `deploy/README.md`).
2. In Atlas, check the access list and the database user (see below).
3. `az login`, then `.\deploy\azure-setup.ps1`. Paste the connection string when asked.
4. Open `<url>/api/health` and `<url>/api/districts`.
5. In Vercel, set `VITE_API_URL` to `<url>/api` and redeploy the site.

## Redeploying

Push to `main`. When the image workflow has finished, run `.\deploy\azure-update.ps1`. To deploy one exact build, pass its short commit SHA: `.\deploy\azure-update.ps1 -Tag 3055b97`.

## Rolling back

Run the update script with the tag of an earlier commit. Every build is tagged with its short SHA, so the old image is still there. `deploy/azure-update.ps1` has a commented command to list revisions and see which image each one used.

## Slow first request

With the minimum replicas at 0, the app stops when it is idle. The first request after a quiet period waits for it to start, which takes a few seconds. The website shows its bundled content in the meantime if the request times out. Setting the minimum to 1 removes the wait but uses the free grant up faster.

## Cost guardrails

- At most 1 replica (`--max-replicas 1`), at 0.25 vCPU and 0.5 GiB.
- Set a budget and alerts in Azure Cost Management before the first deploy.
- Each subscription gets a monthly free grant on the consumption plan: 180,000 vCPU-seconds, 360,000 GiB-seconds and 2 million requests. One replica running all month would use more than that, which is another reason to keep the minimum at 0.
- The environment also creates a Log Analytics workspace, which has its own small charges.
- If in doubt, delete the resource group: `az group delete --name vihara-rg`.

## Atlas

The free tier has no fixed outgoing IP address, so the Atlas access list has to allow `0.0.0.0/0`, which means any address can try to connect. That is acceptable here only because:

- the database user has the `readWrite` role on `vihara` and nothing else, and
- its password is long and generated.

Do not reuse that password anywhere, and rotate it if it is ever shown in a log or a chat. To change it, update the user in Atlas and run `azure-setup.ps1` again with the new string.

## Vercel

In the project settings, set `VITE_API_URL` to the Container App URL plus `/api`, for example `https://<app>.<region>.azurecontainerapps.io/api`, then redeploy. The value is part of the built site, so a change only takes effect after a new build.
