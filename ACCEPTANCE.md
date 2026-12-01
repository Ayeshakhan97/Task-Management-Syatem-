# Acceptance criteria (specification section 12)

Each criterion has automated tests in `tests/acceptance.test.ts`. Run them with `npm test`. `tests/security.test.ts` adds checks for sign-in, takeover attempts, task integrity and data leaks.

To run the same tests against a real PostgreSQL server instead of the built-in one, set `TEST_DATABASE_URL` to an account that may create databases:

```bash
TEST_DATABASE_URL=postgres://user:password@localhost:5432/postgres npm test
```

| No. | Criterion | Test group | How to check by hand (demo data) |
|---|---|---|---|
| 1 | A group administrator can create and maintain all four institution records | AC1 | Sign in as sysadmin, open Institutions, edit one. |
| 2 | The CEO can grant and revoke group-wide administration to named people | AC2 | As ceo, Access control, Grant access, "Group system administrator". Then revoke it. |
| 3 | A delegated administrator cannot exceed the granted scope | AC3 | Give a head "Grant institution-level access". They can only give what they hold, in their own institution. |
| 4 | Every staff category can be registered, including support staff | AC4 | As sohail, Employees, Register employee, category "Support and facilities staff". |
| 5 | Excluding a person from assignment keeps their history | AC5 | Exclude someone, then try to assign them a task. Their old tasks remain. |
| 6 | Institute, Consultancy and Media work without department heads | AC6 and AC7 | Their staff show the institution head or co-heads under "Reports to". |
| 7 | School coordinators are not labelled department heads | AC6 and AC7 | Open the coordinator's record and access grant. |
| 8 | Institution heads manage tasks within their scope | AC8 | As humaiyoon, only Pak British Media work is visible. |
| 9 | Cross-institution tasks need explicit permission | AC9 | As sohail, the new task form has no cross-institution choice until the CEO adds the permission. |
| 10 | Assignment, progress, review, revision, completion, cancellation and overdue are recorded | AC10 | Open any task and read its History panel. |
| 11 | Critical employee, task and permission changes appear in the audit history | AC11 | As ceo, Audit log, then "Check integrity". |
| 12 | Reports respect permissions and scope | AC12 | Run the same report as ceo and as sohail and compare. |

## About the audit log

The database refuses to change or delete audit entries, and each entry is chained to the one before it. "Check integrity" shows whether the chain is still whole. A person with full database administrator rights could still rebuild the whole chain. To detect that, copy the "Latest entry fingerprint" from the check, with its date, and keep it outside the server. Also limit who has database administrator rights.
