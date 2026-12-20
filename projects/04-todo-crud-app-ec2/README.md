# Project 04: Full-Stack To-Do CRUD Application (Express.js, MS SQL Server & AWS EC2)

A full-stack server-rendered To-Do web application built with **Node.js**, **Express.js**, **EJS**, and **Microsoft SQL Server (`TodoAppDB`)**, deployed on an **AWS EC2 Windows Server** instance in `ap-south-1` (Mumbai) and verified publicly over port `3000`.

---

## 1. Deployment Architecture

```text
External Browser / Mobile Device
             │  HTTP (TCP 3000 — AWS Security Group + Windows Firewall)
             ▼
┌──────────────────────────────────────────────────────────┐
│  AWS EC2 — Windows Server 2022 (ap-south-1)              │
│                                                          │
│   ┌────────────────────────┐   Local TCP 1433 (Private)  │
│   │ Node.js + Express.js   │ ──────────────────────────► │
│   │ (server.js | EJS UI)   │    Microsoft SQL Server     │
│   └────────────────────────┘    Express (TodoAppDB)      │
└──────────────────────────────────────────────────────────┘
```

- **Security Boundary:** SQL Server port `1433` is never exposed publicly; the Express backend connects locally over `localhost:1433` using a dedicated `expressjs` SQL login scoped to `TodoAppDB` (`db_owner`).

---

## 2. Tech Stack & Key Features

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Node.js (LTS), Express.js, `mssql`, `dotenv` |
| **Frontend** | EJS Templates, HTML5, CSS3, Bootstrap 5 |
| **Database** | Microsoft SQL Server Express (`TodoAppDB` — `Users`, `Categories`, `Tasks`), SSMS |
| **Cloud Infrastructure** | AWS EC2 (Windows Server 2022, `ap-south-1`), Security Groups, RDP (TCP `3389`) |

- **User Authentication:** Account registration (`/register`), login (`/login`), and session-protected task views.
- **Full CRUD Task Management:** Create, view, edit, update status, and delete tasks persisted in Microsoft SQL Server.

---

## 3. Project Structure

```text
projects/04-todo-crud-app-ec2/
├── todoapp/
│   ├── config/          # Database connection & app configuration
│   ├── middleware/      # Authentication & request middleware
│   ├── public/css/      # Static stylesheets
│   ├── routes/          # Express route handlers (auth & tasks CRUD)
│   ├── utils/           # Helper utilities
│   ├── views/           # EJS templates & partials
│   ├── .env.example     # Environment variable template (no real secrets)
│   ├── package.json
│   └── server.js        # Express application entry point
├── assets/
│   └── screenshots/     # EC2, RDP, local app & mobile verification proofs
└── README.md
```

---

## 4. Environment Configuration

Copy `todoapp/.env.example` to `todoapp/.env` on the server and configure your local SQL Server credentials:

```env
PORT=3000
DB_SERVER=localhost
DB_PORT=1433
DB_NAME=TodoAppDB
DB_USER=expressjs
DB_PASSWORD=<YOUR_STRONG_PASSWORD>
```

---

## 5. Deployment Steps Summary

1. **Provision EC2:** Launch a **Windows Server 2022** EC2 instance in `ap-south-1` with a `50 GiB` `gp3` root volume and Security Group rules for **RDP (`3389`)** and **Custom TCP (`3000`)**.
2. **Install Runtime & Database:** Connect via RDP, install **Node.js LTS**, **Microsoft SQL Server Express**, and **SSMS**.
3. **Configure SQL Server:** Enable **TCP/IP** on static port `1433` in SQL Server Configuration Manager, enable **Mixed Mode Authentication** in SSMS, restart SQL Server, and create `TodoAppDB` with the `expressjs` login (`db_owner`).
4. **Configure Firewall & Launch:** Copy `todoapp/` to `C:\apps\todo-app`, run `npm install`, add a Windows Defender Firewall inbound rule for TCP `3000`, and start the server with `node server.js`.
5. **Verify Access:** Test locally at `http://localhost:3000` and externally from a mobile browser at `http://<EC2-PUBLIC-IP>:3000`.

---

## 6. Verification Proofs

### 1. AWS EC2 Instance Running (`ap-south-1`)
![AWS EC2 Running Instance](./assets/screenshots/01-ec2-instance.png)

### 2. Windows Server Environment via RDP
![EC2 Windows Server RDP Desktop](./assets/screenshots/02-ec2-rdp-desktop.png)

### 3. Account Registration & Login (`/login?registered=1`)
![Todo App Login Page](./assets/screenshots/03-todo-login.png)

### 4. Authenticated Task Dashboard & CRUD Operations (`/tasks`)
![Todo App Task Dashboard](./assets/screenshots/04-todo-tasks-dashboard.png)

### 5. Public Mobile Browser Access via EC2 Public IP (`:3000`)
![Mobile Live Access](./assets/screenshots/05-mobile-public-access.png)

---

## 7. Resource Cleanup Note
The EC2 instance was stopped/terminated after completing multi-device public verification to follow cloud cost-management best practices.