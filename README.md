# Pak British Group TMS

Employee and task management for Pak British Institute, Pak British Consultancy, Pak British Media (PBMDA) and the Pak British Schooling System. Built from the group's requirements specification, version 1.0.

Built with Next.js, TypeScript and PostgreSQL.

## What it does

| Area | What you get |
|---|---|
| Employees | Central register for every staff category, including support staff. Duplicate checks, CSV and Excel import with a preview, transfers with approval, reporting history, photos, export. |
| Access control | Only the Group CEO gives group-wide administration. Others can delegate inside their own scope. Grants can start later, expire, be reviewed, suspended or revoked. |
| Tasks | Draft, assign, accept, progress, submit, review, revise, complete, block and cancel. Files, links, comments, mentions, deadline requests and a full history. |
| Dashboards | Executive, institution and personal views. |
| Notifications | In the portal, and by email once an email server is set. Reminders before deadlines and escalation when overdue. |
| Reports | Group overview, institution, workload, task audit, administrative access and employee register. CSV export and print to PDF. |
| Security | Permission checks on the server, two-step sign-in for sensitive access, password confirmation for high-risk actions, and an audit log that cannot be edited. |

## Try it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer. Open a terminal in this folder and run:

```bash
npm install
npm run setup      # creates .env with new secret keys
npm run demo       # loads sample data and prints a password
npm run dev        # then open http://localhost:3000
```

The demo needs no database server. It uses a built-in copy of PostgreSQL stored in the `data` folder. Stop the web server before running `npm run demo` or any other database command, because the built-in database allows one program at a time.

All demo accounts use the password printed by `npm run demo`:

| Sign in as | To see |
|---|---|
| ceo@demo.example | Everything, including access control and settings |
| sysadmin@demo.example | A group system administrator appointed by the CEO |
| faisal@demo.example | Group management oversight |
| sohail@demo.example | Head of both the Institute and the Consultancy |
| humaiyoon@demo.example | Co-head of Pak British Media |
| qurat@demo.example | Co-head of the Schooling System |
| coordinator@demo.example | School coordinator |
| auditor@demo.example | Read-only auditor |
| lecturer@demo.example | An employee's own work |

People whose names start with "Sample" are invented. Two-step sign-in is switched off in the demo only.

## Start with your real data

Start from an empty database. Never load demo data into the live system.

1. If you tried the demo, delete the `data` folder first.
2. Run `npm install` and `npm run setup`.
3. Open `.env` and set `OWNER_EMAIL` to the Group CEO's sign-in email. For live use, also set `DATABASE_URL` (see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).
4. Run `npm run db:migrate`, then `npm run db:seed`. It prints a temporary password **once**.
5. Run `npm run build`, then `npm start`.
6. Sign in. The portal asks the CEO to choose a new password and set up two-step sign-in with an authenticator app. Keep the recovery codes somewhere safe.

The starting data holds only what your specification confirmed: four institutions and eight leadership records. No emails, joining dates or permissions were made up. Please check each leadership record, especially **employment type**, which is set to "Permanent" only as a placeholder.

### Suggested order after the first sign-in

1. **Employees**: open each leadership record and choose **Create login** with that person's work email. Do not send this first link yet.
2. **Access control**: give each head an "Institution head" grant for their institution. A job title alone gives no access.
3. **Send a new invitation**: after you have granted everything a person needs, choose **New invitation link** (in the message shown after granting, or on the grant's page) and send that link.
4. **Settings**: confirm the policy choices listed in [docs/DECISIONS.md](docs/DECISIONS.md).
5. **Employees, Bulk import**: download the template, fill it in and upload it. Check the preview, then verify and include the new records.

**Why step 3 matters:** if someone has not activated their account yet, giving them access cancels every earlier invitation link. This is deliberate, so that a link someone else may have seen cannot open new access.

Without an email server, the portal shows each invitation or reset link **once** to the administrator who created it. Send it to that person privately. With an email server, the first invitation is emailed when you create the login. Tell the person to use only the newest email.

## If the CEO is locked out

On the server, run:

```bash
npm run owner:recover -- --confirm
```

It prints a new temporary password, resets two-step sign-in, ends all CEO sessions and records the action in the audit log. Only people with server access can run it, so limit who has that access. With the built-in database, stop the web server first.

## Commands

| Command | Purpose |
|---|---|
| `npm run setup` | Create `.env` with new secrets |
| `npm run demo` | Reset and load sample data (built-in database only) |
| `npm run db:migrate` | Create or update the database tables |
| `npm run db:seed` | Load the confirmed starting data into an empty database |
| `npm run dev` | Development server |
| `npm run build`, `npm start` | Production server |
| `npm test` | Automated tests |
| `npm run typecheck` | Type check |
| `npm run owner:recover -- --confirm` | Recover the CEO account |

## Project layout

```
src/app            pages and download routes
src/components     shared interface parts
src/server         rules, permissions, database and email
  services         one file per business area
src/lib            vocabulary and helpers used on both sides
drizzle            database migrations
tests              acceptance and security tests
docs               decisions, acceptance mapping and deployment
```

All business rules and permission checks live in `src/server`. The pages call them and do not make their own decisions.

## Not in this version

These are planned for a later stage or need a decision from the group:

- CRM or employee-portal integration, and WhatsApp messages
- Recurring tasks, task templates, subtasks, dependencies and projects
- Salary, attendance, leave balances, national identity numbers, health or bank details (deliberately not collected)
- Performance scores (the specification asks for none without approval)
- Limiting a manager to only their direct reports (access is limited by institution)
- Languages other than English
- Cloud file storage (uploads are saved on the server's disk) and a Docker setup
