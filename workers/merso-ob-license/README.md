# Merso VIP license Worker

This Cloudflare Worker provides the license verification and private administration API for the VIP obstetric emergency application.

- Production API: https://api.merso1405.ir
- KV binding: `LICENSES`
- The source is deployed as Worker `merso-ob-license`.

## Required Worker bindings and secrets

Bind the existing KV namespace `LICENSES`. Add these as Cloudflare Worker Secrets only:

- `ADMIN_SECRET`
- `VAULT_KEY`

Never commit secret values to GitHub. The admin panel is kept separately on the administrator's personal device and is not included in the Pages deployment.

## Endpoints

- `POST /api/verify`: verify a VIP license and bind a device.
- `POST /api/admin/create`: create a license.
- `GET /api/admin/list`: list licenses.
- `POST /api/admin/revoke`: revoke or restore a license.
- `POST /api/admin/reset-devices`: clear device bindings.
- `POST /api/admin/delete`: delete a license.
