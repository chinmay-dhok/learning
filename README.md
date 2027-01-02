# CyberSkills — Interactive Cybersecurity & Cloud Security Platform

[![Live Platform](https://img.shields.io/badge/Live_Platform-learning.chinmaydhok.com-0b57d0?style=for-the-badge)](https://learning.chinmaydhok.com/)
[![Curriculum](https://img.shields.io/badge/12_Modules_%26_Courses-113_Guided_Hours-1a73e8?style=for-the-badge)](https://learning.chinmaydhok.com/)
[![Labs](https://img.shields.io/badge/100%25_Free-Hands--On_Sandboxes_%26_Simulators-146c2e?style=for-the-badge)](https://learning.chinmaydhok.com/)

An open, self-paced **Cybersecurity Engineering, GRC & Cloud Security Learning Platform** featuring a **12-Week Hands-On Engineering Path** plus a **4-Course Cloud Cybersecurity Deep-Dive Series** — complete with interactive simulators, embedded video lessons, worked audit exemplars, XP/streak tracking, claimable skill badges, and Light/Dark themes.

👉 **Launch Live Platform:** **[https://learning.chinmaydhok.com/](https://learning.chinmaydhok.com/)**

---

## Part 1: 12-Week Cybersecurity Engineering Path (80 Hours)

| Code | Activity | Pace | Interactive Lab & Milestone |
| :--- | :--- | :--- | :--- |
| **0A** | [Git, GitHub & Secret Hygiene](https://learning.chinmaydhok.com/phase-0a-git-github.html) | Week 1 · 6h | `.env` staging rescue simulator + starter `ci.yml` |
| **0B** | [Python APIs, HTTP & Negative Testing](https://learning.chinmaydhok.com/phase-0b-coding-testing.html) | Week 2 · 6.5h | Live HTTP & hostile-input `pytest` simulator (`200/400/401/404`) |
| **0C** | [Cloud Primitives: IAM, VPC & Storage](https://learning.chinmaydhok.com/phase-0c-cloud-basics.html) | Week 3 · 6.5h | Shared Responsibility matrix + IAM wildcard & port auditor |
| **T1** | [Application Security (OWASP & STRIDE)](https://learning.chinmaydhok.com/track-1-appsec.html) | Weeks 4–5 · 13h | Vulnerable vs. Patched Diff Explorer (IDOR, SQLi, XSS, SSRF) |
| **T2** | [Code Security & Secure SDLC Gates](https://learning.chinmaydhok.com/track-2-codesec.html) | Weeks 6–7 · 13h | 5-Finding SAST/SCA/Secrets triage workbench + GitHub Actions gate |
| **T3** | [GRC, Risk Registers & Audit Automation](https://learning.chinmaydhok.com/track-3-grc-compliance.html) | Weeks 8–9 · 12h | 5×5 Cyber Risk Calculator + NIST CSF 2.0 / SOC 2 / ISO 27001 mapper |
| **T4** | [Cloud Security, Terraform IaC & SIEM](https://learning.chinmaydhok.com/track-4-cloudsec.html) | Weeks 10–11 · 13h | Terraform (`main.tf`) Checkov misconfiguration auditor |
| **12** | [Capstone: Secure Notes SaaS & Interview](https://learning.chinmaydhok.com/week-12-capstone.html) | Week 12 · 10h | Full portfolio repo blueprint + mock security interview Q&A |

---

## Part 2: Cloud Cybersecurity Deep-Dive Series (Courses 1–4 · 33 Hours)

| Course | Deep-Dive Curriculum | Duration | Core Topics & Worked Exemplars |
| :--- | :--- | :--- | :--- |
| **C1** | [Security Principles in Cloud Computing](https://learning.chinmaydhok.com/course-1-cloud-security-principles.html) | 8.0h | 5 layers of trusted cloud infra, multi-tenant Zero Trust, serverless/storage tiers, supply chain SLSA, retail bank Terraform audit |
| **C2** | [Cloud Risk Management, Hierarchy & SAIF](https://learning.chinmaydhok.com/course-2-risk-compliance-governance.html) | 8.0h | Org → Folder → Project inheritance, Org Policy constraints, Digital Sovereignty, Secure AI Framework (SAIF), 2 NIST 800-53 exemplars |
| **C3** | [Identity, Zero Trust, Containers & Encryption](https://learning.chinmaydhok.com/course-3-threats-identity-encryption.html) | 8.5h | Basic vs. Predefined IAM, MFA fallback breaches, Access Context Manager, rehydration, Dockerfile audit, DEK/KEK KMS & PII tokenization |
| **C4** | [SecOps, YARA-L Hunting, Forensics & BCDR](https://learning.chinmaydhok.com/course-4-secops-incident-recovery.html) | 8.5h | 4 Audit Log types, Cyber Kill Chain, YARA-L v2.0 correlation rules, forensic write-blocking, SOAR playbooks, RTO/RPO & VM Backup/DR |

---

## Part 3: ISC2 9-Certification Interactive Study Studio

👉 **[https://learning.chinmaydhok.com/isc2/](https://learning.chinmaydhok.com/isc2/)** — Original interactive exam studio covering **all 9 public ISC2 blueprints** (`CC`, `SSCP`, `CISSP`, `CCSP`, `CGRC`, `CSSLP`, `ISSAP`, `ISSEP`, `ISSMP`) with 56 domains, 123 concept cards, 137 scenario questions, 134 flashcards, 30 cheat sheets, and 5 hands-on labs (ALE Calculator, Cloud Shared Responsibility Matrix, Control Classifier, Ports Speed Matcher, and FIPS 199 High-Water Mark & ROSI Calculator).

---

## Run Locally

```bash
git clone https://github.com/chinmay-dhok/learning.git
cd learning
python3 start_academy.py
```
