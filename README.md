# Web Computing with Cloud Deployment

Coursework, hands-on lecture practice, practical labs, and cloud-deployed projects built during the **Web Computing with Cloud Deployment** programme conducted by **Coder Technologies** at **Saraswati College of Engineering, Kharghar**.

**Student:** Aniket Aragkar (TE-A, IT | Roll No. 04)

---

## 1. Projects & Cloud Deployments

| # | Project | Tech Stack & AWS Services | Folder | Status | Live Link / Proof |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **1** | Profile Landing Page | HTML5, CSS3, Bootstrap 5, JavaScript, GitHub Pages | [`projects/01-profile-landing-page`](./projects/01-profile-landing-page) | 🟡 In Progress | _Pending GitHub Pages URL_ |
| **2** | Currency Rates ETL Pipeline | AWS Lambda (Node.js), Amazon S3, Amazon SNS | [`projects/02-currency-rates-etl-pipeline`](./projects/02-currency-rates-etl-pipeline) | ✅ Completed | _Serverless (Logs & Proof in README)_ |
| **3** | Static Website Deployment (CI/CD) | HTML5, Amazon S3, GitHub Actions | [`project-static-website-cicd`](./project-static-website-cicd) | ✅ Completed | _Verified via S3 Endpoint (Proofs in README)_ |
| **4** | Full-Stack To-Do CRUD Application | Node.js, Express.js, EJS, MS SQL Server, AWS EC2 | [`projects/04-todo-crud-app-ec2`](./projects/04-todo-crud-app-ec2) | ✅ Completed | _Verified on EC2 Public IP (Proofs in README)_ |

---

## 2. Practical Labs

| # | Lab Module | Scope | Folder | Status |
| :--- | :--- | :--- | :--- | :---: |
| **1** | JavaScript DOM Manipulation & Interaction | Interactive DOM & event-handling exercises (Labs 1–20 & 22; separate HTML + `script.js`) | [`practical-labs/javascript-dom-labs`](./practical-labs/javascript-dom-labs) | ✅ Completed |
| **2** | JavaScript Core Fundamentals (Node.js) | Variables, conditionals, loops, strings, arrays, functions & objects (Labs 21–50) | [`practical-labs/javascript-core-labs`](./practical-labs/javascript-core-labs) | ✅ Completed |
| **3** | MS SQL Server `TodoAppDB` Practical Labs | Schema DDL, seed data & 34 DQL, DML, and DDL query exercises | [`practical-labs/mssql-todoapp-labs`](./practical-labs/mssql-todoapp-labs) | ✅ Completed |
| **4** | AWS S3 Practical Labs | 18 bucket, storage class, versioning & static hosting exercises via Console & CLI | [`practical-labs/aws-s3-labs`](./practical-labs/aws-s3-labs) | ⬜ Pending |

---

## 3. Workshop Lectures

| Module | Coverage | Folder | Status |
| :--- | :--- | :--- | :---: |
| **01. HTML5** | Core & semantic tags, tables, lists, iframes, SVG/video/audio, forms, URLs/HTTPS, HTTP fundamentals | [`workshop-lectures/01-html5`](./workshop-lectures/01-html5) | ✅ Completed |
| **02. CSS3 & Responsive Design** | Selectors, Google Fonts, Box Model, Flexbox, Grid, CSS variables, media queries, animations, APM/minification | [`workshop-lectures/02-css3`](./workshop-lectures/02-css3) | ✅ Completed |
| **03. Bootstrap 5** | CDNs, versioning & integrity hashing, grid system, cards, responsive navbar, hero, sidebar, carousels | [`workshop-lectures/03-bootstrap5`](./workshop-lectures/03-bootstrap5) | ✅ Completed |
| **04. Git & GitHub** | Local Git workflows, branching, merge conflict resolution, remotes, GitHub Pages, OSS & Agile concepts | [`workshop-lectures/04-git-and-github`](./workshop-lectures/04-git-and-github) | ✅ Completed |
| **05. JavaScript** | DOM manipulation, event handling, `querySelectorAll`, Fetch API & core JavaScript fundamentals | [`workshop-lectures/05-javascript`](./workshop-lectures/05-javascript) | ✅ Completed |
| **06. MS SQL Server** | RDBMS concepts, SSMS GUI & scripting, `TodoAppDB` schema design, seed data, CRUD & JOINs | [`workshop-lectures/06-mssql-server`](./workshop-lectures/06-mssql-server) | ✅ Completed |
| **07. Node.js & Express.js** | Express.js setup, routing, HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) & status codes | [`workshop-lectures/07-expressjs`](./workshop-lectures/07-expressjs) | ✅ Completed |
| **08. AWS Cloud & Architecture** | IAM, S3, EC2, RDS, Lambda, SNS, IaaS/PaaS/SaaS/IaC, CI/CD pipelines & cloud architectural diagrams | [`workshop-lectures/08-aws-cloud-concepts`](./workshop-lectures/08-aws-cloud-concepts) | ✅ Completed |

---

## 4. Technologies & Core Concepts

- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript (ES6+), responsive design, DOM manipulation, and client-side form validation
- **Backend & Database:** Node.js, Express.js, EJS, RESTful routing, HTTP methods & status codes, Microsoft SQL Server, and SSMS (`TodoAppDB`)
- **Version Control & CI/CD:** Git, GitHub, GitHub Pages, and GitHub Actions automated deployment workflows
- **Cloud Computing (AWS):** IAM, Amazon S3, EC2, RDS, AWS Lambda, Amazon SNS, and AWS architectural diagrams
- **Web Engineering Fundamentals:** URLs/DNS/TLDs, TLS/HTTPS, browser sandboxing, CDNs, data integrity hashing, APM, compression & minification, UTC/Unix epoch, OSS licensing, Agile, and IaaS/PaaS/SaaS/IaC

---

## 5. Repository Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy-s3.yml                        # Automated S3 CI/CD pipeline (Project 3)
├── project-static-website-cicd/                 # Project 3: Static website synced to S3 via GitHub Actions
├── workshop-lectures/                           # Hands-on lecture practice by module
│   ├── 01-html5/
│   ├── 02-css3/
│   ├── 03-bootstrap5/
│   ├── 04-git-and-github/
│   ├── 05-javascript/
│   ├── 06-mssql-server/
│   ├── 07-expressjs/
│   └── 08-aws-cloud-concepts/
├── practical-labs/                              # Practical lab exercises
│   ├── javascript-dom-labs/                     # Labs 1–20 & 22: DOM manipulation & events
│   ├── javascript-core-labs/                    # Labs 21–50: Node.js core fundamentals
│   ├── mssql-todoapp-labs/                      # Labs 01–34: TodoAppDB DQL, DML & DDL
│   └── aws-s3-labs/                             # Labs 01–18: S3 Console & CLI operations
├── projects/
│   ├── 01-profile-landing-page/                 # Project 1: GitHub Pages Portfolio
│   ├── 02-currency-rates-etl-pipeline/          # Project 2: AWS Lambda + S3 + SNS ETL
│   └── 04-todo-crud-app-ec2/                    # Project 4: Express + MS SQL on AWS EC2 + Architecture
├── .gitignore
└── README.md
```

---

## 6. Reference Materials

- [Trainer Reference Repository](https://github.com/dp-aptx/workshop-web-and-cloud-computing)

### Official Documentation

- [MDN Web Docs](https://developer.mozilla.org/)
- [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/)
- [Microsoft Transact-SQL Reference](https://learn.microsoft.com/en-us/sql/t-sql/language-reference)
- [AWS CLI S3 Reference](https://awscli.amazonaws.com/v2/documentation/api/latest/reference/s3/index.html)