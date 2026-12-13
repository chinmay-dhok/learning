# CyberSkills — Interactive Cybersecurity & Cloud Security Platform

[![Live Platform](https://img.shields.io/badge/Live_Platform-chinmay--dhok.github.io%2Flearning-0b57d0?style=for-the-badge)](https://chinmay-dhok.github.io/learning/)
[![Curriculum](https://img.shields.io/badge/12_Modules_%26_Courses-113_Guided_Hours-1a73e8?style=for-the-badge)](https://chinmay-dhok.github.io/learning/)
[![Labs](https://img.shields.io/badge/100%25_Free-Hands--On_Sandboxes_%26_Simulators-146c2e?style=for-the-badge)](https://chinmay-dhok.github.io/learning/)

An open, self-paced **Cybersecurity Engineering, GRC & Cloud Security Learning Platform** featuring a **12-Week Hands-On Engineering Path** plus a **4-Course Cloud Cybersecurity Deep-Dive Series** — complete with interactive simulators, embedded video lessons, worked audit exemplars, XP/streak tracking, claimable skill badges, and Light/Dark themes.

👉 **Launch Live Platform:** **[https://chinmay-dhok.github.io/learning/](https://chinmay-dhok.github.io/learning/)**

---

## Part 1: 12-Week Cybersecurity Engineering Path (80 Hours)

| Code | Activity | Pace | Interactive Lab & Milestone |
| :--- | :--- | :--- | :--- |
| **0A** | [Git, GitHub & Secret Hygiene](https://chinmay-dhok.github.io/learning/phase-0a-git-github.html) | Week 1 · 6h | `.env` staging rescue simulator + starter `ci.yml` |
| **0B** | [Python APIs, HTTP & Negative Testing](https://chinmay-dhok.github.io/learning/phase-0b-coding-testing.html) | Week 2 · 6.5h | Live HTTP & hostile-input `pytest` simulator (`200/400/401/404`) |
| **0C** | [Cloud Primitives: IAM, VPC & Storage](https://chinmay-dhok.github.io/learning/phase-0c-cloud-basics.html) | Week 3 · 6.5h | Shared Responsibility matrix + IAM wildcard & port auditor |
| **T1** | [Application Security (OWASP & STRIDE)](https://chinmay-dhok.github.io/learning/track-1-appsec.html) | Weeks 4–5 · 13h | Vulnerable vs. Patched Diff Explorer (IDOR, SQLi, XSS, SSRF) |
| **T2** | [Code Security & Secure SDLC Gates](https://chinmay-dhok.github.io/learning/track-2-codesec.html) | Weeks 6–7 · 13h | 5-Finding SAST/SCA/Secrets triage workbench + GitHub Actions gate |
| **T3** | [GRC, Risk Registers & Audit Automation](https://chinmay-dhok.github.io/learning/track-3-grc-compliance.html) | Weeks 8–9 · 12h | 5×5 Cyber Risk Calculator + NIST CSF 2.0 / SOC 2 / ISO 27001 mapper |
| **T4** | [Cloud Security, Terraform IaC & SIEM](https://chinmay-dhok.github.io/learning/track-4-cloudsec.html) | Weeks 10–11 · 13h | Terraform (`main.tf`) Checkov misconfiguration auditor |
| **12** | [Capstone: Secure Notes SaaS & Interview](https://chinmay-dhok.github.io/learning/week-12-capstone.html) | Week 12 · 10h | Full portfolio repo blueprint + mock security interview Q&A |

---

## Part 2: Cloud Cybersecurity Deep-Dive Series (Courses 1–4 · 33 Hours)

| Course | Deep-Dive Curriculum | Duration | Core Topics & Worked Exemplars |
| :--- | :--- | :--- | :--- |
| **C1** | [Security Principles in Cloud Computing](https://chinmay-dhok.github.io/learning/course-1-cloud-security-principles.html) | 8.0h | 5 layers of trusted cloud infra, multi-tenant Zero Trust, serverless/storage tiers, supply chain SLSA, retail bank Terraform audit |
| **C2** | [Cloud Risk Management, Hierarchy & SAIF](https://chinmay-dhok.github.io/learning/course-2-risk-compliance-governance.html) | 8.0h | Org → Folder → Project inheritance, Org Policy constraints, Digital Sovereignty, Secure AI Framework (SAIF), 2 NIST 800-53 exemplars |
| **C3** | [Identity, Zero Trust, Containers & Encryption](https://chinmay-dhok.github.io/learning/course-3-threats-identity-encryption.html) | 8.5h | Basic vs. Predefined IAM, MFA fallback breaches, Access Context Manager, rehydration, Dockerfile audit, DEK/KEK KMS & PII tokenization |
| **C4** | [SecOps, YARA-L Hunting, Forensics & BCDR](https://chinmay-dhok.github.io/learning/course-4-secops-incident-recovery.html) | 8.5h | 4 Audit Log types, Cyber Kill Chain, YARA-L v2.0 correlation rules, forensic write-blocking, SOAR playbooks, RTO/RPO & VM Backup/DR |

---

## Run Locally

```bash
git clone https://github.com/chinmay-dhok/learning.git
cd learning
python3 start_academy.py
```
