# Module 04: Git, GitHub, Merge Conflicts & Software Engineering Practices

Hands-on practice files, command references, and research notes covering local Git version control, branching, merge conflict resolution, GitHub remotes, GitHub Pages, Open Source Software (OSS), and Agile development.

---

## 1. Practice Structure: Without Git vs. With Git

| Folder | Purpose | Key Takeaway |
| :--- | :--- | :--- |
| [`without-git/`](./without-git) | Four manually duplicated HTML files (`index_v1.html`, `index_v2.html`, `index_final.html`, `index_final_v2.html`) | Manual file copying clutters directories, obscures who changed what and why, and makes rolling back or collaborating error-prone. |
| [`with-git/`](./with-git) | Single tracked [`index.html`](./with-git/index.html) and resolved [`merge-exercise.md`](./with-git/merge-exercise.md) | Git maintains full snapshot history inside `.git`, keeping the working directory clean while enabling branching, diffs, rollbacks, and collaboration. |

---

## 2. Core Git & GitHub Workflow Commands

```bash
# Configure user identity
git config --global user.name "Aniket Aragkar"
git config --global user.email "you@example.com"

# Initialize, stage, and commit locally
git init -b main
git status
git add .
git commit -m "feat: add initial project files"

# Inspect commit history and differences
git log --oneline --graph --all --decorate
git diff

# Branching and merging
git checkout -b feature-branch
git checkout main
git merge feature-branch

# Connect and synchronize with GitHub
git remote add origin [https://github.com/](https://github.com/)<username>/<repository>.git
git push -u origin main
git pull origin main
```

---

## 3. Merge Conflict Resolution Walkthrough

A **merge conflict** occurs when two branches modify the same lines of a file (or one branch deletes a file another branch edits) and Git cannot automatically decide which change to keep.

### Conflict Markers Produced by Git
When merging `feature-2` into `main` after `feature-1` already modified line 1 of `merge-exercise.md`:

```text
<<<<<<< HEAD
Hello from Branch Feature-1
=======
Hello from Branch Feature-2
>>>>>>> feature-2
```

### Resolution Steps
1. Run `git status` to identify conflicted files (`both modified: merge-exercise.md`).
2. Open the file, decide whether to keep the current change, the incoming change, or combine both, and remove all conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
3. Stage the resolved file (`git add merge-exercise.md`).
4. Complete the merge commit (`git commit -m "merge: resolve greeting conflict between feature-1 and feature-2"`).
5. Verify the merged commit graph with `git log --oneline --graph --all --decorate`.

---

## 4. GitHub Pages Static Hosting

GitHub Pages serves static HTML, CSS, and JavaScript directly from a repository over HTTPS:
1. Ensure the repository contains an entry `index.html` at the root (or inside `/docs`).
2. Open **Repository Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. Access the published site at `https://<username>.github.io/<repository>/`.

---

## 5. Research Notes: Open Source Software (OSS) & Agile

### Open Source Software (OSS)
- **Definition:** Software whose source code is publicly accessible under a license that allows anyone to inspect, use, modify, and redistribute it.
- **Common Licenses:**
  - **Permissive (MIT, Apache 2.0, BSD):** Minimal restrictions; allows reuse in both open-source and proprietary commercial software with attribution.
  - **Copyleft (GPL):** Requires derivative works to be distributed under the same open-source license.
- **Collaboration Model:** Contributors fork repositories, make focused changes on feature branches, and open **Pull Requests (PRs)** for code review and automated CI checks before merging.

### Agile Software Development
- **Core Philosophy:** Emphasizes iterative, incremental delivery over rigid upfront planning—prioritizing working software, customer collaboration, and responding to change.
- **Common Practices (Scrum / Kanban):**
  - Work is broken into prioritized **User Stories** stored in a **Product Backlog**.
  - Teams deliver shippable increments in short time-boxed iterations called **Sprints** (typically 1–2 weeks).
  - Regular feedback loops include **Daily Standups**, **Sprint Reviews** (demos), and **Sprint Retrospectives** (process improvements).
- **Connection to Git & CI/CD:** Short feature branches, frequent small commits, pull requests, and automated deployments directly support Agile's rapid feedback cycle.

---

## 6. Verification Screenshots
- ![Git Merge Conflict Markers](./assets/screenshots/git-merge-conflict.png)
- ![Resolved Git Log Graph](./assets/screenshots/git-log-graph.png)