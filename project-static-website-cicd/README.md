# Project 03: Static Website Deployment with CI/CD (Amazon S3 + GitHub Actions)

Automated CI/CD pipeline that validates and deploys a static HTML5 website to **Amazon S3** whenever website files or workflow definitions are pushed to the `main` branch.

---

## 1. Architecture & Pipeline Stages

```text
Git Push (main)
      │
      ▼
GitHub Actions (.github/workflows/deploy-s3.yml)
  ├── 1. build                (Verify project folder and index.html exist)
  ├── 2. unit-tests           (Confirm index.html is present and non-empty)
  ├── 3. deploy               (Authenticate via IAM secrets & run aws s3 sync --delete)
  ├── 4. deployment-summary   (Log final deployment status)
  └── 5. notify-team          (Confirm deployment completion)
      │
      ▼
Amazon S3 Static Website Hosting (ap-south-1)
```

---

## 2. AWS & GitHub Configuration

| Component | Configuration |
| :--- | :--- |
| **Hosting** | Amazon S3 bucket in `ap-south-1` with Static Website Hosting enabled (`index.html`) and public read (`s3:GetObject`) bucket policy |
| **IAM Security** | Dedicated IAM user (`github-s3-deployer`) with an inline policy scoped strictly to the target S3 bucket |
| **GitHub Secrets** | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, and `S3_BUCKET_NAME` |
| **Workflow File** | [`/.github/workflows/deploy-s3.yml`](../.github/workflows/deploy-s3.yml) (supports both `push` on `main` and manual `workflow_dispatch`) |

---

## 3. Verification Proofs

### 1. Dedicated IAM Deployment User
![IAM User Configuration](./assets/screenshots/iam-user.png)

### 2. GitHub Actions Pipeline (All 5 Jobs Passing)
![GitHub Actions 5-Job Pipeline](./assets/screenshots/github-actions-pipeline.png)

### 3. Synchronized Amazon S3 Bucket Contents
![Amazon S3 Bucket Objects](./assets/screenshots/s3-bucket-objects.png)

### 4. Deployed Live Static Website
![Live S3 Static Website](./assets/screenshots/live-s3-website.png)

---

## 4. Resource Cleanup Note
Following AWS security best practices, IAM access keys can be deactivated/rotated or the demo S3 bucket removed once verification is complete without affecting repository documentation (non-website paths are excluded from workflow triggers).