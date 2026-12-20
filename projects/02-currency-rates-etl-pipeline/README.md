# Project 02: Serverless Currency Rates ETL Pipeline (AWS Lambda, S3 & SNS)

A serverless micro-ETL (Extract, Transform, Load) pipeline built on AWS that fetches live foreign exchange rates, computes foreign currency equivalents in **INR**, archives timestamped JSON snapshots in **Amazon S3** using date-partitioned keys, and sends real-time execution summaries via **Amazon SNS**.

---

## 1. Architecture Overview

```text
Open Exchange Rate API (JSON)
            │
            ▼  [Extract & Transform]
  AWS Lambda (Node.js | ap-south-1)
      │                       │
      ▼  [Load]               ▼  [Notify]
Amazon S3 Bucket        Amazon SNS Topic
(YYYY/MM/DD/*.json)     (Email Notification)
```

---

## 2. AWS Services & Configuration

| Service | Resource / Role | Purpose |
| :--- | :--- | :--- |
| **AWS Lambda** | `currency-rates-etl` (Node.js ES Module) | Executes the Extract, Transform, Load, and Notification workflow on demand. |
| **Amazon S3** | Date-partitioned private bucket | Stores transformed JSON snapshots under `YYYY/MM/DD/currency-rates-HHMMSS.json`. |
| **Amazon SNS** | Standard Topic + Email Subscription | Delivers formatted INR exchange rate summaries to subscribed email addresses. |
| **AWS IAM** | Lambda Execution Role | Grants CloudWatch logging (`AWSLambdaBasicExecutionRole`), S3 write, and SNS publish permissions. |

---

## 3. Repository Files

| File | Description |
| :--- | :--- |
| [`src/currency-rates-basic.mjs`](./src/currency-rates-basic.mjs) | Initial Lambda prototype fetching and transforming `USD`, `GBP`, `SGD`, `AED`, and `JPY` into INR. |
| [`src/index.mjs`](./src/index.mjs) | Full serverless ETL handler integrating `@aws-sdk/client-s3` and `@aws-sdk/client-sns` via environment variables. |
| [`sample-output/sample-output.json`](./sample-output/sample-output.json) | Sample transformed JSON file downloaded directly from the Amazon S3 output bucket. |

---

## 4. Environment Variables

Configure these keys under **Lambda → Configuration → Environment variables** so no bucket names or ARNs are hardcoded in source control:

| Variable | Example Value | Description |
| :--- | :--- | :--- |
| `S3_BUCKET_NAME` | `aniket-currency-rates-etl` | Destination Amazon S3 bucket for JSON snapshots. |
| `SNS_TOPIC_ARN` | `arn:aws:sns:ap-south-1:<ACCOUNT_ID>:aniket-currency-rates-topic` | Amazon SNS Topic ARN for email delivery. |

---

## 5. Execution Walkthrough & Verification Proofs

### Step 1: Configure IAM Execution Role Permissions
Attach S3 and SNS permissions alongside `AWSLambdaBasicExecutionRole` to the Lambda execution role so the function can log to CloudWatch, write objects to S3, and publish messages to SNS.

![IAM Role Permissions](./assets/screenshots/iam-role-permissions.png)

### Step 2: Create Amazon SNS Topic & Confirm Email Subscription
Provision a Standard SNS topic in `ap-south-1`, attach an Email subscription, and confirm via inbox until the subscription status reads **Confirmed**.

![Amazon SNS Confirmed Subscription](./assets/screenshots/sns-subscription.png)

### Step 3: Deploy & Test the AWS Lambda Function
Deploy `src/index.mjs` with `S3_BUCKET_NAME` and `SNS_TOPIC_ARN` configured, then run test event `test-etl` to verify `Status: Succeeded`.

![AWS Lambda Test Execution](./assets/screenshots/lambda-execution.png)

### Step 4: Verify Date-Partitioned JSON Output in Amazon S3
Confirm the timestamped JSON artifact (`currency-rates-HHMMSS.json`) is stored inside `YYYY/MM/DD/` in the S3 bucket.

![Amazon S3 Output Object](./assets/screenshots/s3-output.png)

### Step 5: Verify Amazon SNS Email Notification
Confirm delivery of the real-time execution summary and formatted INR rates from `no-reply@sns.amazonaws.com`.

![Amazon SNS Email Notification](./assets/screenshots/email-notification.png)