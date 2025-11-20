**Project: Portfolio Website**

- **Location:** `C:\Users\pavit\Downloads\portfolio-website`

**Quick Start (PowerShell)**

```powershell
# go to project folder
Set-Location 'C:\Users\pavit\Downloads\portfolio-website'

# install dependencies (uses pnpm)
pnpm install

# start dev server
pnpm dev
```

Open http://localhost:3000

**Contact form (how it sends messages)**

- The contact form first POSTs to a server API at `POST /api/contact` (implemented in `app/api/contact/route.ts`).
- The API uses SMTP (via `nodemailer`) and requires SMTP credentials set in `.env.local`.
- If the API is not configured or sending fails, the form falls back to opening the user's mail client with a pre-filled `mailto:` so a message can still be sent.

**Configure SMTP (local)**

1. Copy the example file:

```powershell
copy .env.local.example .env.local
```

2. Edit `.env.local` and set your SMTP credentials:

- `SMTP_HOST` — e.g., `smtp.mailtrap.io` (Mailtrap), `smtp.sendgrid.net`, `smtp.gmail.com` (Gmail requires app password).
- `SMTP_PORT` — commonly `587` for STARTTLS or `465` for SSL/TLS.
- `SMTP_USER` / `SMTP_PASS` — credentials provided by your SMTP provider.
- `SMTP_SECURE` — `true` for secure port 465, otherwise `false`.
- `CONTACT_EMAIL` — the recipient email address for contact messages.

Recommended for testing: use Mailtrap (https://mailtrap.io) — it gives you SMTP credentials and displays received messages in its dashboard.

**Testing the contact flow**

1. With `.env.local` configured, restart the dev server (`pnpm dev`) so Next picks up env variables.
2. Open the site and go to Contact. Fill form and click **Send Message**.
3. If SMTP is correct, the API will send the email to `CONTACT_EMAIL`.
4. If SMTP is missing or sending fails, the form will open your default mail client with a prefilled email (fallback).

**Where to look for errors**

- Dev server console (terminal running `pnpm dev`) will log server-side errors from `/api/contact` (it prints `Error in /api/contact` with details).
- Browser console may show client-side fetch errors.

**If you still don’t receive emails**

- Verify SMTP credentials by testing them in Mailtrap or another SMTP test tool.
- Ensure `CONTACT_EMAIL` is set correctly.
- For Gmail, use an app password (https://support.google.com/accounts/answer/185833) and `SMTP_SECURE=true`, port `465`.
- Check spam/junk folder for delivered messages.
- Check firewall/port restrictions if using a self-hosted SMTP server.

**Optional next steps**

- Add richer API logging to capture provider responses (not in production logs).
- Integrate a transactional email provider API (SendGrid/Mailgun) instead of SMTP for higher reliability.

**Files of interest**

- `components/contact.tsx` — client form, sends POST to `/api/contact` and handles fallback.
- `app/api/contact/route.ts` — server API using `nodemailer`.
- `.env.local.example` — template for SMTP/env vars.

If you want, I can:
- Add more verbose API error details in the response to help debug SMTP issues (`verbose`).
- Run a test send here if you paste SMTP test credentials (Mailtrap) (`test`).
- Make a small admin UI to view sent messages locally (`admin`).

Reply which one you'd like next.