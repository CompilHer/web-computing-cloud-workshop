# Module 08: AWS Cloud Fundamentals & Architecture

Reference notes and architectural diagram analyses covering core AWS services, cloud service models, Infrastructure as Code (IaC), data pipelines, CI/CD, and cloud system design.

---

## 1. Core AWS Services Covered

| Service | Category | Role in Cloud Applications |
| :--- | :--- | :--- |
| **AWS IAM** | Security & Identity | Manages users, groups, roles, and least-privilege policies controlling access to AWS resources. |
| **Amazon S3** | Object Storage | Durable object storage used for static website hosting, ETL JSON outputs, backups, and media assets. |
| **Amazon EC2** | Compute | Provisionable virtual servers (Windows / Linux) used to host backend runtimes and full-stack applications. |
| **Amazon RDS** | Managed Database | Managed relational database service automating provisioning, patching, backups, and scaling. |
| **AWS Lambda** | Serverless Compute | Event-driven functions that execute code on demand without provisioning or managing servers. |
| **Amazon SNS** | Messaging & Alerts | Pub/sub notification service used to deliver execution summaries and monitoring alerts via email or endpoints. |

---

## 2. Cloud Service Models & DevOps Concepts

### IaaS vs. PaaS vs. SaaS
- **IaaS (Infrastructure as a Service):** Provides virtualized compute, networking, and storage while you manage the OS, runtime, and application (e.g., **Amazon EC2**, **VPC**).
- **PaaS (Platform as a Service):** Abstracts underlying OS and server administration so teams focus on code and data (e.g., **Amazon RDS**, **AWS Lambda**, **AWS Elastic Beanstalk**).
- **SaaS (Software as a Service):** Complete, ready-to-use applications delivered over the internet (e.g., **GitHub**, **Gmail**, **Figma**).

### Infrastructure as Code (IaC)
- Defines cloud infrastructure (VPCs, subnets, buckets, compute instances, IAM roles) in declarative, version-controlled configuration files (such as **AWS CloudFormation** or **Terraform**).
- Eliminates manual console drift and enables repeatable, peer-reviewed environment provisioning.

### Data Engineering & ETL Pipelines
- **ETL (Extract, Transform, Load):** Fetches raw data from upstream APIs or operational databases, normalizes/transforms it into structured formats (such as JSON or Parquet), and loads it into durable storage (such as **Amazon S3**) for analytics and downstream reporting.

### CI/CD Pipelines
- **Continuous Integration & Continuous Deployment** (e.g., **GitHub Actions → Amazon S3**) automatically build, verify, and deploy code changes on every push—reducing manual steps, preventing deployment errors, and shortening release cycles.

---

## 3. AWS Architectural Diagram Breakdowns

Architectural diagrams serve as a shared blueprint for infrastructure planning, security boundary reviews, cost estimation, and onboarding documentation.

> *Reference diagrams sourced from [dp-aptx/workshop-web-and-cloud-computing](https://github.com/dp-aptx/workshop-web-and-cloud-computing).*

### 1. Load-Balanced Web Application (VPC, ELB, EC2 & RDS)
![Load-Balanced EC2 and RDS Architecture](./diagrams/01-load-balanced-ec2-rds.png)
- **Traffic Flow:** `Amazon Route 53` (DNS) → `Elastic Load Balancer` inside an `Amazon VPC` → multiple `Amazon EC2` application instances → centralized `Amazon RDS` database.
- **Design Pattern:** Horizontally scales the compute tier behind a load balancer for high availability while decoupling persistent relational data into a managed RDS instance.

### 2. Serverless Web Application Architecture
![Serverless Web Application Architecture](./diagrams/02-serverless-web-application.png)
- **Frontend & Auth:** Static assets hosted in `Amazon S3` and distributed via `Amazon CloudFront`; users authenticate through `Amazon Cognito`.
- **API & Compute:** `Amazon API Gateway` invokes dedicated `AWS Lambda` handlers (`GET`, `POST`, `Authorizer`, `Processing`) operating under an IAM `Lambda Execution Role`.
- **Data & Observability:** Persists structured data in `Amazon DynamoDB`, binary assets in `S3`, and routes logs/alerts through `Amazon CloudWatch` to `Amazon SNS`.

### 3. Serverless Media Processing & Streaming Pipeline
![Serverless Video Streaming Architecture](./diagrams/03-serverless-video-streaming.png)
- **Ingestion Flow:** Authenticated admins upload video files through `AWS AppSync` (GraphQL) to an S3 `InputBucket`, triggering `AWS Lambda`.
- **Processing & Storage:** Lambda records video metadata in `DynamoDB`, fetches keys from `AWS Secrets Manager`, and invokes `AWS Elemental MediaConvert` to transcode and write outputs to an S3 output bucket.
- **Delivery:** Viewers authenticate via `Cognito` and stream content securely through `Amazon CloudFront` using Lambda-generated signed URLs, supported by `AWS Amplify` and `AWS CloudFormation`.