# 📋 Project Backlog – React Front

This backlog tracks the key features and tasks for implementing JWT authentication in the project.  
Statuses follow the legend below and are updated as development progresses.

---

## 📌 Legend – Task Status

- ✅ **Done** – Task completed
- 🚧 **In Progress** – Task actively being worked on
- 🕓 **To Do** – Task not yet started
- 🔥 **High Priority** – Critical feature or urgent fix

---

## 🚀 Epic 1 – Authentication

| Task             | Priority | Status | Assignee    | Due Date   | Finish Date | Notes                                                             |
| ---------------- |:--------:|:------:|:-----------:| ---------- | ----------- | ----------------------------------------------------------------- |
| Login Process    | 🔥       | ✅      | _Hasintsoa_ | 2025-08-10 | 2025-08-10  | Using `JWT Authentication` and Stock in Cookies                   |
| Logout Process   | 🔥       | ✅      | _Hasintsoa_ | 2025-09-20 | 2025-09-19  | Revoke token after logout on backend remove token in localstorage |
| Forgot password  | 🔥       | ✅      | _Hasintsoa_ | 2025-09-20 | 2025-09-19  |                                                                   |
| Register Process | 🔥       | ✅      | _Hasintsoa_ | 2025-09-22 |             |                                                                   |
| Refresh token    | 🔥       | 🚧     | _Hasintsoa_ | 2025-09-22 |             | Implement refresh token on remember me                            |

---

## 🚀 Epic 2 – MCP Client

| Task | Priority | Status | Assignee | Due Date | Notes |
| ---- | -------- | ------ | -------- | -------- | ----- |
|      |          |        |          |          |       |

---

## 🗒 Notes

- **Epic 1** covers the full authentication lifecycle: login, token issuance, refresh, and security checks.
- Redis integration is used for tracking login attempts to mitigate brute-force attacks.
- Future work may include **multi-factor authentication (MFA)** and **OAuth2 social logins**.
