# Going live

This guide is for the person who sets up the server.

## What you need

- A server with Node.js 22.12 or newer. It must keep running and keep its disk, because uploaded files are stored on it.
- PostgreSQL 16 (the version the tests were run against).
- A domain name with HTTPS, through a reverse proxy such as Nginx or Caddy.
- An email (SMTP) account for invitations, password resets and reminders. Optional but strongly advised.

Hosts that wipe the disk between requests or deployments, such as most serverless platforms, are not suitable without first moving file storage to a cloud bucket.

## Settings in `.env`

| Name | Value |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string. **Required for live use.** |
| `APP_SECRET` | 32 or more random characters. `npm run setup` creates it. Back it up. If it changes, everyone must set up two-step sign-in again. |
| `CRON_SECRET` | Random text that protects `/api/cron` |
| `APP_URL` | The public address, for example `https://tms.example.com`. Used in links, and `https` turns on secure cookies. |
| `OWNER_EMAIL` | The Group CEO's sign-in email, used once by the first seed |
| `SMTP_URL`, `MAIL_FROM` | Email delivery |
| `STORAGE_DIR` | Folder for uploads. Keep it outside the web root and back it up. |
| `TRUST_PROXY` | `1` only when your reverse proxy sets `X-Forwarded-For` itself. It is used to record client addresses and limit sign-in attempts. |
| `DISABLE_SCHEDULER` | `1` if you call `/api/cron` yourself |

Never commit `.env` or send it by chat or email.

## Install

```bash
npm ci
npm run setup          # then edit .env
npm run db:migrate
npm run db:seed        # first time only; prints the CEO's temporary password once
npm run build
npm start              # listens on port 3000
```

Keep it running with a service manager such as `systemd` or PM2. Point the reverse proxy at port 3000. In Nginx, allow uploads with `client_max_body_size 30m;`.

Have the CEO sign in straight away to change the temporary password and set up two-step sign-in.

## Reminders and escalation

The web server runs them every five minutes. If you prefer an outside timer, set `DISABLE_SCHEDULER=1` and call this on a schedule:

```bash
curl -H "Authorization: Bearer $CRON_SECRET" https://tms.example.com/api/cron
```

The same job also applies transfers on their effective date and records grants that have expired.

## Health check

`GET /api/health` returns `{"status":"ok"}` when the database answers.

## Backups

Back up all three together, every day, and practise restoring them:

1. The PostgreSQL database (`pg_dump`)
2. The upload folder (`STORAGE_DIR`)
3. `.env`, kept separately and securely

## Updating

Back up first. Then replace the code and run `npm ci`, `npm run db:migrate`, `npm run build`, and restart.

## Before real data goes in

- [ ] The group has approved the choices in [DECISIONS.md](DECISIONS.md).
- [ ] The site is reachable only over HTTPS.
- [ ] Two-step sign-in is on in Settings (it is on by default).
- [ ] The database account used by the portal is not a database superuser, and only named people have superuser access.
- [ ] Backups run and a restore has been tested.
- [ ] Email delivery has been tested with one invitation.
- [ ] No demo data is present.
- [ ] Someone independent has reviewed the security of the deployed system. The automated tests do not replace this.
- [ ] A data retention and privacy policy is agreed.

## Dependency notice

`npm audit --omit=dev` reported no known problems in the packages the live site uses at the time of building. A full `npm audit` reports moderate notices in a database development tool (`drizzle-kit`), which the running site does not use. Run both again before launch.
