# Policy decisions to confirm

Section 14 of the specification lists items that are not yet confirmed. The portal needs some answer to run, so each has a cautious default below. **These defaults are proposals, not approved policy.** Please review them with the Group CEO.

"Change it in" shows where an administrator can change the choice without a developer.

| Area | Default in this version | Change it in |
|---|---|---|
| Official naming | Portal "Pak British Group TMS". PBMDA shows as "Pak British Media (PBMDA)". | Settings; Institutions |
| CEO account | One protected owner account for Sir Abid Khurram. Nobody in the portal can disable or take it over. Recovery needs a command on the server. | Recovery method: server access policy |
| Group Management permissions | The "Group management" profile can view the directory, tasks and reports across the group. Anything more must be added by the CEO. | Access control, per person |
| Delegated administrators | The CEO may appoint more than one group system administrator. People with group-wide access may *request* a grant; only the CEO approves it. | Access control |
| Co-heads | Each co-head has a separate grant with the same starting permissions. Each can be changed or revoked on its own. | Access control, per person |
| Sir Sohail Pervaiz | One account with two separate grants, one for the Institute and one for the Consultancy. | Access control |
| Who manages employee records | Set by permission. An institution head starts with register, edit, verify and include. Transfer, suspend or separate, export and logins are not included. | Access control |
| Employee data | Required: name, institution, job title, category and employment type. Salary, attendance, leave balances, HR documents, national identity numbers, health and bank details are not collected. | Needs development |
| Who creates tasks | Only people with the "Create tasks" permission. | Settings: "What may employees without task permissions create?" |
| Assignment | Exactly one accountable person. Collaborators and watchers are optional. | Settings: "Allow collaborators on tasks" |
| Cross-institution work | Needs the separate "Assign work across institutions" permission, held for the lead institution. It is not in any starting set except the group system administrator. The lead institution's review rules apply. | Access control |
| Task review | Every institution requires review before completion. An institution may let low-priority tasks close without it. Nobody reviews work they did. | Institutions, per institution |
| Accepting tasks | The assignee accepts a task before starting it. | Settings |
| Projects, subtasks, recurring tasks, templates, dependencies | Not in this version. | Needs development |
| Notification channels | In-app and email. No WhatsApp. People can turn off some emails; permission-change notices are always sent. | Profile; Settings |
| Reminders and escalation | Reminders 72 and 24 hours before the due time. Escalation 24 hours after it. | Settings |
| Reports and scoring | Reports follow each person's permissions. There is no performance score. | Access control |
| Technology | Next.js and PostgreSQL with built-in sign-in. No CRM or employee-portal link yet. Hosting is for the group to approve. | Deployment |
| Resignation or termination | Recording a separation disables the login, revokes grants, ends leadership and reporting lines and removes the person from task work. Records and history stay. | Fixed |
| Suspension | The login is disabled at once. | Fixed |
| Leave | The record is marked "On leave" and open tasks are flagged so work can be covered. Login is not disabled. | Fixed |
| Transfer | Needs an approval reference and a password. The old reporting line and access tied to the old institution end. Task history stays. | Fixed |
| Locations | A free-text "Work location" field. Branches are not separate records. | Needs development |
| Languages and devices | English only. Works on desktop and phone. | Needs development |
| Sign-in security | Two-step sign-in is required for the CEO and anyone with a sensitive permission. Sign-out after 60 idle minutes or 12 hours in total. | Settings |

## Also please confirm

- **Employment type** on the eight leadership records is "Permanent" only as a placeholder.
- **Leadership emails** were not in the specification, so none were entered.
- **Data retention**: nothing is deleted automatically. The group should set a retention period and a backup policy.
- **Reporting lines**: Faisal Abid and Madam Komal Abid report to the CEO. Institution heads are shown under "Group Management" as a body, following section 2.2.
