# Portfolio development and contact API

## Run locally

```sh
npm install
cp .env.example .env
npm run dev
```

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` in `.env` to a working SMTP account. Messages are delivered to `ali.bayatmokhtari96@gmail.com`. The sender address must be accepted by your SMTP provider. Port 465 uses TLS; other ports use STARTTLS as negotiated by Nodemailer.

## Contact behavior

GitHub Pages is static and cannot run the SvelteKit contact endpoint. The Pages build therefore sets `PUBLIC_CONTACT_MODE=mailto`; the form opens the visitor's email app with the message addressed to Ali. The direct email link remains available if they do not have an email app configured.

When the app runs on a server-capable SvelteKit adapter, the same form uses `POST /api/contact`. Set `PUBLIC_CONTACT_MODE=api` (the default) and configure SMTP as above. The API also accepts JSON for external clients.

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "company": "Example Co",
  "inquiryType": "Job Opportunity",
  "message": "I'd like to talk about a senior frontend role."
}
```

`inquiryType` must be one of `Job Opportunity`, `Freelance Project`, `Consulting`, `Collaboration`, or `Other`. The optional `website` honeypot field must be empty.

- `201`: message accepted for delivery (`{ "ok": true, "message": "..." }`)
- `400`: invalid JSON or fields (`{ "ok": false, "message": "...", "errors": {} }`)
- `413`: request body exceeds 16 KB
- `429`: the client address exceeded three requests per ten minutes; includes `Retry-After`
- `502`: SMTP delivery failed
- `503`: SMTP settings are missing or invalid

The rate limiter is in-memory and therefore applies per running server process. For multi-instance deployment, place a shared rate limiter in front of this endpoint. Contact submissions are retained in the destination mailbox; there is no database or public submissions endpoint. The API is not hosted by GitHub Pages.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy.yml` builds the static site for repository path `/alibayatmokhtari` and deploys it on each push to `main`. Enable Pages once in repository settings with **Build and deployment → Source → GitHub Actions**.

## Local production build

```sh
npm run build
npm run preview
```
