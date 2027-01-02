/* ==========================================================================
   ISC2 CC Interactive Study Studio — 100% Original Content
   Aligned strictly to ISC2's public 2026 Certified in Cybersecurity (CC)
   5-domain exam outline. Zero third-party copyrighted question text.
   ========================================================================== */

window.CC_DATA = {
  domains: [
    {
      id: 1,
      code: "D1",
      title: "Security Principles",
      short: "Security Principles",
      weight: 24,
      color: "var(--c-cloud)",
      colorHex: "#8ab4f8",
      badgeClass: "badge-cloud",
      summary: "Foundational assurance concepts, CIA Triad, authentication & non-repudiation, risk management, security controls, AI trust basics, and the ISC2 Code of Ethics.",
      concepts: [
        {
          id: "d1-cia",
          title: "CIA Triad, DAD & Non-Repudiation",
          tag: "Core",
          summary: "Every security decision maps back to protecting Confidentiality, Integrity, or Availability — or preventing their opposites: Disclosure, Alteration, and Destruction (DAD).",
          bullets: [
            "Confidentiality: Keep sensitive data hidden from unauthorized viewers (encryption, RBAC, MFA, data classification).",
            "Integrity: Ensure data stays accurate and unaltered in transit and at rest (SHA-256 hashing, digital signatures, version checks).",
            "Availability: Keep systems reachable when authorized users need them (redundancy, load balancing, backups, DDoS filtering).",
            "Non-repudiation: Proof that an action came from a specific identity so the sender cannot deny it (asymmetric digital signatures + immutable audit logs)."
          ],
          example: "A hospital stores encrypted MRI scans (Confidentiality), signs each radiology report with the doctor's private key (Integrity + Non-repudiation), and runs dual-region storage so ER doctors never lose access during an outage (Availability).",
          trap: "Watch out: hashing alone proves Integrity, NOT Non-repudiation. To prove WHO sent a message, you need a digital signature (private key) or PKI.",
          ai: "For AI systems, Integrity also covers training data integrity (preventing data poisoning) and Availability covers rate-limiting expensive model inference endpoints."
        },
        {
          id: "d1-risk",
          title: "Risk Management & Treatment Options",
          tag: "High-Yield",
          summary: "Risk is the intersection of a threat exploiting a vulnerability against an asset. Organizations measure risk qualitatively (High/Medium/Low) or quantitatively (dollars).",
          bullets: [
            "Core formulas: SLE = AV × EF  |  ALE = SLE × ARO  |  Safeguard Value = (ALE_before − ALE_after) − Annual Cost.",
            "Mitigate (Reduce): Deploy controls (MFA, patching, firewall rules) to shrink likelihood or impact.",
            "Transfer (Share): Shift financial impact via cyber insurance or contractual SLAs (you still own accountability and reputation).",
            "Avoid: Stop the risky activity completely (e.g., retiring an unpatchable legacy payment portal).",
            "Accept: Acknowledge low/costly-to-fix risk formally in writing — must be signed off by business leadership, not IT alone."
          ],
          example: "A $200,000 web app faces a 25% exposure factor from outages happening twice a year: SLE = $50,000; ALE = $100,000/yr. Spending $25,000/yr on failover that cuts ALE to $10,000 saves $65,000/yr net.",
          trap: "Cyber insurance does NOT eliminate risk or transfer legal/regulatory accountability — it only transfers part of the financial loss.",
          ai: "Shadow AI (staff pasting customer data into unapproved chatbots) should be assessed on data sensitivity, then mitigated with approved enterprise tools + DLP, not ignored."
        },
        {
          id: "d1-controls",
          title: "Security Control Categories & Functions",
          tag: "High-Yield",
          summary: "Controls are classified on two independent axes: HOW they are implemented (category) and WHEN they act (function).",
          bullets: [
            "Administrative (Managerial): Policies, training, background checks, incident plans, vendor audits.",
            "Technical (Logical): Firewalls, MFA, EDR, encryption, SIEM alerts, automated patch baselines.",
            "Physical: Fences, turnstiles, badge readers, CCTV, mantraps, fire suppression, cable locks.",
            "Functions: Preventive (stops incident), Detective (spots it), Corrective (fixes/restores), Deterrent (discourages), Compensating (alternative control), Recovery (rebuilds)."
          ],
          example: "A warning sign outside a server room is Physical + Deterrent. A CCTV camera is Physical + Detective. A security awareness email test is Administrative + Detective.",
          trap: "Backups are usually Corrective/Recovery (they don't stop ransomware from hitting; they help you restore afterward). A firewall blocking port 22 is Technical + Preventive.",
          ai: "Input guardrails blocking prompt injection are Technical + Preventive; logging prompts for anomaly review is Technical + Detective."
        },
        {
          id: "d1-ethics",
          title: "ISC2 Code of Ethics (4 Mandatory Canons)",
          tag: "Must Know",
          summary: "The 4 Canons are ranked in strict priority order. If two canons ever conflict, the higher canon wins.",
          bullets: [
            "1. Protect society, the common good, necessary public trust and confidence, and the infrastructure.",
            "2. Act honorably, honestly, justly, responsibly, and legally.",
            "3. Provide diligent and competent service to principals (employers/clients).",
            "4. Advance and protect the profession."
          ],
          example: "If an employer asks you to hide a vulnerability that puts hospital patients at physical risk, Canon 1 (protect society) overrides Canon 3 (duty to employer).",
          trap: "Never confuse the order: Society → Honor/Law → Principals → Profession. Safety of people always comes first."
        },
        {
          id: "d1-privacy",
          title: "Privacy Basics & Data Lifecycle",
          tag: "Core",
          summary: "Security protects data from unauthorized access; privacy governs how personal data is collected, used, retained, and shared.",
          bullets: [
            "Data minimization: Collect only the personal fields genuinely required for the stated business purpose.",
            "PII vs. Sensitive Data: Email/phone/ID numbers vs. health, biometric, or financial records requiring stricter controls.",
            "Data States: At rest (AES-256 disk/DB encryption), In transit (TLS 1.3), In use (enclaves/memory protection).",
            "Destruction: Crypto-shredding, overwriting, or physical destruction (shredding/degaussing) beats simply emptying a recycle bin."
          ],
          example: "An e-commerce site masks card numbers to the last 4 digits and automatically purges expired guest shipping addresses after 90 days.",
          ai: "Avoid training shared models on raw customer PII without consent, legal basis, and anonymization/tokenization."
        }
      ]
    },
    {
      id: 2,
      code: "D2",
      title: "Security Governance",
      short: "Security Governance",
      weight: 17.3,
      color: "var(--c-grc)",
      colorHex: "#fdd663",
      badgeClass: "badge-grc",
      summary: "Policies, standards, procedures, guidelines, frameworks, legal & regulatory compliance, security culture, awareness training, and continuity/redundancy basics.",
      concepts: [
        {
          id: "d2-hierarchy",
          title: "Governance Documents: Policy → Standard → Procedure → Guideline",
          tag: "High-Yield",
          summary: "Knowing which document is mandatory vs. advisory — and high-level vs. step-by-step — is a classic exam favorite.",
          bullets: [
            "Policy (Mandatory, High-level): Management's 'why' and 'what' (e.g., Acceptable Use Policy, Remote Access Policy).",
            "Standard (Mandatory, Specific): Measurable requirements supporting policy (e.g., TLS 1.3 required; 14-char minimum passphrase).",
            "Procedure / SOP (Mandatory, Step-by-step): Exact repeatable instructions to execute a task (e.g., offboarding checklist).",
            "Guideline (Optional, Advisory): Recommended best practices when judgment is needed (e.g., tips for spotting phishing)."
          ],
          example: "Policy: 'All corporate laptops must be encrypted.' Standard: 'Use AES-256 full-disk encryption.' Procedure: 'Click Settings → Enable Disk Encryption → Escrow recovery key.' Guideline: 'Lock your screen anytime you step away.'",
          trap: "Only Guidelines are discretionary/optional. Policies, Standards, and Procedures are mandatory."
        },
        {
          id: "d2-compliance",
          title: "Frameworks, Laws & Third-Party Assurance",
          tag: "Core",
          summary: "Governance aligns security controls with business goals, legal duties, and vendor obligations.",
          bullets: [
            "Common frameworks: NIST CSF (Govern, Identify, Protect, Detect, Respond, Recover), ISO/IEC 27001 (ISMS).",
            "Privacy & sector rules: GDPR (EU personal data), HIPAA (US healthcare), PCI DSS (payment card environments).",
            "Due Diligence vs. Due Care: Due diligence = researching/assessing risk before acting; Due care = actually taking reasonable steps to act.",
            "Vendor contracts: Use NDAs, SLAs (uptime/response targets), and security questionnaires to manage third-party risk."
          ],
          example: "Reviewing a payroll vendor's SOC 2 Type II report before signing is Due Diligence; enforcing SSO and least privilege after onboarding them is Due Care.",
          ai: "AI governance introduces model inventories, acceptable-use policies, bias testing, and vendor data-retention clauses ('zero training on customer data')."
        },
        {
          id: "d2-bcdr",
          title: "Business Continuity (BCP), DR & Redundancy",
          tag: "High-Yield",
          summary: "Keeping critical business functions running during disruptions and restoring IT systems afterward.",
          bullets: [
            "Business Impact Analysis (BIA): Identifies critical processes, outage impacts, and target recovery metrics.",
            "RPO (Recovery Point Objective): Maximum acceptable DATA LOSS measured in time (drives backup frequency).",
            "RTO (Recovery Time Objective): Maximum acceptable DOWNTIME measured in time (drives failover speed).",
            "BCP focuses on keeping business operations going; DRP focuses on restoring IT infrastructure after a disaster.",
            "Redundancy eliminates Single Points of Failure (SPOF): RAID, dual ISPs, dual power supplies, active-active clusters."
          ],
          example: "If a bank sets RPO = 15 min and RTO = 2 hours, it must replicate/back up transactions at least every 15 minutes and fail over/restore service within 2 hours.",
          trap: "RPO = data loss (looking BACK in time to the last good backup). RTO = downtime (looking FORWARD until systems are back up)."
        },
        {
          id: "d2-culture",
          title: "Security Culture & Awareness Training",
          tag: "Core",
          summary: "People are both a top target and a critical line of defense. Security awareness builds everyday habits.",
          bullets: [
            "Tailored role-based training: Developers get secure coding; finance gets BEC/invoice-fraud drills; everyone gets phishing awareness.",
            "Blameless reporting culture: Staff who accidentally click a link must feel safe reporting it fast (shrinks dwell time).",
            "Measure behavior, not just completion checkboxes: Track click rates, report rates, and mean time to report phishing."
          ],
          example: "Adding a one-click 'Report Phish' button in email and praising employees who report simulated lures increases early detection across the org."
        }
      ]
    },
    {
      id: 3,
      code: "D3",
      title: "IAM Concepts",
      short: "IAM Concepts",
      weight: 20,
      color: "var(--c-ai)",
      colorHex: "#c58af9",
      badgeClass: "badge-ai",
      summary: "Identification, Authentication, Authorization, Accounting (IAAA), MFA factors, Least Privilege, Separation of Duties, RBAC/ABAC/MAC/DAC, and physical/logical access.",
      concepts: [
        {
          id: "d3-iaaa",
          title: "IAAA & Authentication Factors (MFA)",
          tag: "Must Know",
          summary: "Every access decision flows through four steps: Identify → Authenticate → Authorize → Account.",
          bullets: [
            "Identification: Claiming who you are (username, employee ID, email address).",
            "Authentication: Proving who you are (password, passkey, smart card, fingerprint).",
            "Authorization: Deciding what you are allowed to do (read-only vs. admin).",
            "Accounting (Auditing): Logging what you actually did and when.",
            "True MFA requires 2+ DIFFERENT factor types: Something you KNOW (password/PIN), HAVE (hardware token/authenticator app), ARE (fingerprint/iris)."
          ],
          example: "Using a password + a PIN is only single-factor (two 'know' items). Using a password + FIDO2 security key is true MFA ('know' + 'have').",
          trap: "Two passwords or password + security question = STILL single-factor authentication!"
        },
        {
          id: "d3-principles",
          title: "Least Privilege, Need to Know & Separation of Duties",
          tag: "High-Yield",
          summary: "Minimize blast radius by granting only the minimum access required — and splitting sensitive actions across roles.",
          bullets: [
            "Principle of Least Privilege (PoLP): Grant users/services only the permissions needed for their job, nothing extra.",
            "Need to Know: Restrict access to specific sensitive records even within the same clearance/role.",
            "Separation of Duties (SoD): Split critical workflows (e.g., request payment vs. approve payment) so no single person can commit fraud undetected.",
            "Zero Trust: Never trust implicitly based on network location; continuously verify identity, device health, and context."
          ],
          example: "A developer can deploy code to staging, QA signs off, and an automated pipeline promotes to production — no single engineer writes and self-approves a prod release.",
          ai: "Apply Least Privilege to AI agents and service accounts too: read-only API scopes, short-lived tokens, and human approval before destructive tool calls."
        },
        {
          id: "d3-models",
          title: "Access Control Models: DAC, MAC, RBAC & ABAC",
          tag: "High-Yield",
          summary: "Organizations pick an access control model based on scale, sensitivity, and regulatory rigor.",
          bullets: [
            "DAC (Discretionary): Resource OWNER decides who gets access (common in shared drives / Google Docs / Linux file permissions).",
            "MAC (Mandatory): System enforces strict labels/clearances (Top Secret / Secret); owners cannot override (military/government).",
            "RBAC (Role-Based): Permissions attach to job ROLES (HR Analyst, SOC Tier 1); scales cleanly when people change teams.",
            "ABAC (Attribute-Based): Dynamic rules evaluate user, resource, device, time, and location (e.g., 'allow only from corporate laptop during business hours')."
          ],
          example: "When an employee moves from Finance to Marketing, RBAC lets you swap one role group instead of hunting down 40 individual file ACLs.",
          trap: "If a question mentions 'clearances and classification labels enforced by the OS', pick MAC. If it mentions 'file owner grants permission', pick DAC."
        },
        {
          id: "d3-lifecycle",
          title: "Account Lifecycle & Privileged Access",
          tag: "Core",
          summary: "Stale accounts and forgotten admin keys are among the easiest entry points for attackers.",
          bullets: [
            "Onboarding (Provisioning) → Periodic Access Reviews → Role Change (avoid privilege creep!) → Offboarding (Deprovisioning immediately).",
            "SSO (Single Sign-On) + Federation (SAML/OIDC): Centralize login, speed offboarding, and reduce password reuse.",
            "Privileged Access Management (PAM): Just-in-time admin elevation, session recording, no daily browsing with admin accounts."
          ],
          example: "When a contractor leaves on Friday at 5 PM, disabling their SSO account cuts off email, VPN, Git, and cloud consoles within minutes."
        }
      ]
    },
    {
      id: 4,
      code: "D4",
      title: "Networking & Cloud Security",
      short: "Networking & Cloud",
      weight: 21.3,
      color: "var(--c-code)",
      colorHex: "#81c995",
      badgeClass: "badge-code",
      summary: "OSI & TCP/IP models, IP addressing, key ports/protocols, firewalls & segmentation, wireless security, cloud deployment models, and shared responsibility.",
      concepts: [
        {
          id: "d4-osi",
          title: "OSI Model & TCP/IP Basics",
          tag: "Core",
          summary: "A layered mental model for locating faults and placing the right security control at the right layer.",
          bullets: [
            "L7 Application (HTTP/HTTPS, DNS, SMTP) · L6 Presentation (TLS/encoding) · L5 Session.",
            "L4 Transport (TCP reliable 3-way handshake vs. UDP fast/connectionless).",
            "L3 Network (IP routing, ICMP, routers) · L2 Data Link (MAC addresses, switches, VLANs) · L1 Physical (cables, fiber, radio).",
            "TCP vs. UDP: TCP = SYN → SYN-ACK → ACK (web, email, SSH); UDP = lower overhead, no handshake (DNS lookups, streaming, VoIP)."
          ],
          example: "A switch forwards frames using MAC addresses (Layer 2); a router forwards packets using IP addresses (Layer 3); a WAF inspects HTTP payloads (Layer 7)."
        },
        {
          id: "d4-segmentation",
          title: "Segmentation, Firewalls, VPNs & DMZ",
          tag: "High-Yield",
          summary: "Flat networks let attackers move laterally everywhere. Segmentation contains breaches to small zones.",
          bullets: [
            "Firewall: Filters traffic by IP/port/protocol/state (stateful) or app identity (NGFW). Default policy should be Implicit Deny.",
            "DMZ (Demilitarized Zone / Screened Subnet): Isolates public-facing servers (web, mail) from the internal corporate LAN.",
            "VLAN / Micro-segmentation: Logically separates Finance, Guest Wi-Fi, IoT, and Prod databases even on shared hardware.",
            "IDS vs. IPS: IDS alerts passively (out-of-band); IPS blocks actively inline.",
            "VPN: Encrypts traffic over untrusted networks (e.g., remote worker laptop → corporate gateway)."
          ],
          example: "Putting smart office TVs and visitor phones on an isolated Guest VLAN stops a compromised IoT camera from reaching internal payroll servers."
        },
        {
          id: "d4-cloud",
          title: "Cloud Models & Shared Responsibility",
          tag: "Must Know",
          summary: "Moving to the cloud shifts infrastructure maintenance — NOT accountability for your data, identities, and configurations.",
          bullets: [
            "Deployment models: Public (shared cloud vendor), Private (dedicated single org), Hybrid (on-prem + cloud), Multi-cloud (multiple providers).",
            "IaaS (VMs, storage, vNets): Provider secures physical DC/hypervisor; YOU patch the OS, apps, IAM, and data.",
            "PaaS (managed DBs, App Engine): Provider also patches the OS/runtime; YOU secure app code, configs, IAM, and data.",
            "SaaS (email, CRM, docs): Provider runs the app; YOU still own IAM, MFA, sharing settings, and data classification."
          ],
          example: "If an employee marks a cloud storage bucket 'publicly readable', that's a Customer configuration error — the cloud provider didn't get hacked.",
          trap: "Across ALL cloud models (IaaS, PaaS, SaaS), the Customer is always responsible for their Data, Users/Identities, and Access Policies.",
          ai: "When adopting SaaS AI copilots or API LLMs, check tenant isolation, prompt logging, and whether inputs are retained for model retraining."
        },
        {
          id: "d4-crypto",
          title: "Symmetric vs. Asymmetric Encryption & Hashing",
          tag: "High-Yield",
          summary: "Pick the right cryptographic primitive for speed, key exchange, or integrity checks.",
          bullets: [
            "Symmetric (AES-256): ONE shared secret key. Super fast, ideal for bulk data/disks. Challenge = secure key sharing.",
            "Asymmetric (RSA, ECC): Public key + Private key pair. Slower; solves key exchange and enables digital signatures.",
            "Hashing (SHA-256): One-way fixed-length fingerprint. Not reversible! Used for integrity verification & salted password storage.",
            "TLS (HTTPS): Uses asymmetric crypto during the handshake to agree on a fast symmetric session key."
          ],
          example: "To send an encrypted email only Alice can read, encrypt with Alice's PUBLIC key (only her PRIVATE key decrypts). To sign it as Bob, sign with Bob's PRIVATE key."
        }
      ]
    },
    {
      id: 5,
      code: "D5",
      title: "Security Operations & IR",
      short: "SecOps & IR",
      weight: 17.3,
      color: "var(--c-app)",
      colorHex: "#f28b82",
      badgeClass: "badge-app",
      summary: "Logging & SIEM monitoring, hardening & patching, vulnerability management, backup strategy (3-2-1), social engineering defense, and the Incident Response lifecycle.",
      concepts: [
        {
          id: "d5-ir",
          title: "Incident Response Lifecycle (Order Matters!)",
          tag: "Must Know",
          summary: "Memorize the exact sequence so you never jump to wiping a laptop before preserving evidence or containing the threat.",
          bullets: [
            "1. Preparation: Playbooks, IR team contacts, backups, logging, tabletop exercises — done BEFORE an incident.",
            "2. Detection & Analysis: SIEM/EDR alert triage, confirming true positive, scoping affected systems.",
            "3. Containment: Stop the bleeding (isolate host from network, disable compromised account) — preserve evidence first.",
            "4. Eradication: Remove malware, close root cause vulnerability, reset stolen credentials.",
            "5. Recovery: Restore clean systems from verified backups, monitor closely before full production.",
            "6. Post-Incident Activity (Lessons Learned): Blameless retrospective, update controls/playbooks."
          ],
          example: "An analyst spots ransomware encrypting one laptop: first isolate it from Wi-Fi/LAN (Containment) to protect the file share — don't immediately unplug power and destroy RAM evidence."
        },
        {
          id: "d5-monitoring",
          title: "Logging, SIEM, EDR & Hardening",
          tag: "Core",
          summary: "Visibility detects breaches early; hardening removes unnecessary attack surface before attackers arrive.",
          bullets: [
            "SIEM: Centralizes logs from firewalls, servers, cloud, and IAM to correlate attacks and trigger alerts.",
            "EDR: Monitors endpoint behavior (suspicious PowerShell, credential dumping) and supports remote host isolation.",
            "Hardening: Remove unused services/ports, change default passwords, enforce configuration baselines, apply timely patches.",
            "Change Management: Test patches/changes, document approvals, keep a rollback plan so fixes don't cause outages."
          ],
          example: "A single failed login is noise; 50 failed logins from one IP followed by a successful admin login at 3 AM triggers a high-severity SIEM correlation rule.",
          ai: "AI-assisted SOC triage can summarize alerts and flag anomalies faster, but humans must validate high-impact containment actions."
        },
        {
          id: "d5-backups",
          title: "3-2-1 Backup Rule & Ransomware Resilience",
          tag: "High-Yield",
          summary: "Backups only count if they are immutable, isolated from attackers, and regularly test-restored.",
          bullets: [
            "3 copies of data (1 production + 2 backups).",
            "2 different storage media or platforms (e.g., local NAS + cloud object storage).",
            "1 copy off-site / air-gapped / immutable so ransomware cannot encrypt or delete it.",
            "Full (all data, slow backup/fast restore), Incremental (changes since last backup), Differential (changes since last full)."
          ],
          example: "An organization runs Sunday Full + Mon–Sat Incremental backups, locking an immutable cloud copy with Object Lock for 30 days. Always test restores quarterly!",
          trap: "An untested backup is just a hope. A synced cloud folder (like Drive sync) is NOT a ransomware backup because deletions/encryptions sync too."
        },
        {
          id: "d5-social",
          title: "Common Attacks & Social Engineering Defense",
          tag: "Core",
          summary: "Many breaches start with human manipulation rather than a zero-day exploit.",
          bullets: [
            "Phishing (email), Spear Phishing (targeted), Whaling (executives), Vishing (voice), Smishing (SMS).",
            "BEC (Business Email Compromise): Spoofed or hijacked CEO/vendor email requesting urgent wire transfers.",
            "Technical attacks: Ransomware, SQL Injection, XSS, DoS/DDoS, Man-in-the-Middle (MitM / On-path).",
            "Best defense: Defense-in-depth — MFA + email authentication (SPF/DKIM/DMARC) + out-of-band callback verification + user awareness."
          ],
          example: "A CFO receives an urgent SMS asking to buy gift cards or change vendor bank details. Out-of-band verification (calling the known number on file) stops it cold.",
          ai: "Watch for AI-enabled voice cloning (deepfake vishing) and hyper-personalized phishing — verify sensitive money/reset requests using a separate trusted channel."
        }
      ]
    }
  ],

  questions: [
    // DOMAIN 1 (8 Qs)
    {
      id: "q1", domain: 1, tag: "CIA Triad",
      stem: "A payroll server goes offline during peak payday processing after a power supply failure, leaving employees unable to view payslips. Which primary pillar of the CIA triad is impacted?",
      options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
      answer: 2,
      rationale: "Availability ensures authorized users can access systems and data when needed. No data was disclosed (Confidentiality) or modified (Integrity)."
    },
    {
      id: "q2", domain: 1, tag: "Controls",
      stem: "A company places a sign reading '24/7 Video Surveillance — Authorized Personnel Only' outside its data center door. How is this sign classified?",
      options: ["Technical and Preventive", "Physical and Deterrent", "Administrative and Detective", "Physical and Corrective"],
      answer: 1,
      rationale: "A warning sign is a tangible physical item meant to discourage unauthorized entry — making it Physical and Deterrent. The camera itself would be Physical and Detective."
    },
    {
      id: "q3", domain: 1, tag: "Risk Calc",
      stem: "A customer database is valued at $250,000. A specific outage scenario is expected to damage 20% of its value and occur once every 2 years (ARO = 0.5). What is the Annualized Loss Expectancy (ALE)?",
      options: ["$50,000", "$12,500", "$25,000", "$100,000"],
      answer: 2,
      rationale: "SLE = AV × EF = $250,000 × 0.20 = $50,000. ALE = SLE × ARO = $50,000 × 0.5 = $25,000 per year."
    },
    {
      id: "q4", domain: 1, tag: "ISC2 Ethics",
      stem: "You discover a critical flaw in your employer's medical device firmware that could harm patients. Your manager orders you to stay silent until next quarter's release. Under the ISC2 Code of Ethics, which canon takes highest priority?",
      options: [
        "Provide diligent and competent service to principals",
        "Advance and protect the profession",
        "Protect society, the common good, public trust, and infrastructure",
        "Keep internal product defects confidential under all conditions"
      ],
      answer: 2,
      rationale: "Canon 1 (Protect society and the common good) is the highest-ranked canon and overrides Canon 3 (duty to principals/employers) whenever human safety or public trust is at stake."
    },
    {
      id: "q5", domain: 1, tag: "Risk Treatment",
      stem: "A startup decides to purchase a cyber insurance policy to help cover breach notification and legal costs after a ransomware incident. Which risk treatment strategy is this?",
      options: ["Risk Avoidance", "Risk Transfer (Sharing)", "Risk Mitigation", "Risk Acceptance"],
      answer: 1,
      rationale: "Cyber insurance shifts part of the financial impact to a third party (Risk Transfer/Sharing). Note that the company still retains legal accountability and reputational risk."
    },
    {
      id: "q6", domain: 1, tag: "Non-repudiation",
      stem: "Which mechanism BEST provides non-repudiation for a signed financial contract sent electronically?",
      options: ["Encrypting the file with a shared symmetric password", "Sending the file over plain HTTP", "Digitally signing the file hash with the sender's private key", "Compressing the file into a ZIP archive"],
      answer: 2,
      rationale: "A digital signature created with the sender's unique private key verifies both integrity and origin, preventing the sender from denying they signed it."
    },
    {
      id: "q7", domain: 1, tag: "Privacy",
      stem: "A mobile flashlight app requests access to a user's full contact list, location history, and microphone. Which privacy principle is it violating?",
      options: ["Data Availability", "Data Minimization", "Non-repudiation", "Defense in Depth"],
      answer: 1,
      rationale: "Data minimization means collecting only the personal data strictly necessary to deliver the stated function."
    },
    {
      id: "q8", domain: 1, tag: "AI Security",
      stem: "Employees begin pasting internal customer contracts into an unapproved public AI chatbot to draft summaries. What is the BEST first risk-reduction step?",
      options: [
        "Block all internet access for the entire company permanently",
        "Ignore the behavior because AI tools speed up productivity",
        "Issue clear AI acceptable-use guidance and provide an approved, privacy-protected enterprise option",
        "Encrypt employee laptop hard drives with AES-256"
      ],
      answer: 2,
      rationale: "Addressing shadow AI requires combining governance (acceptable-use policy) with a safe, approved alternative that protects confidential data from model retention/training."
    },

    // DOMAIN 2 (6 Qs)
    {
      id: "q9", domain: 2, tag: "Governance",
      stem: "Which governance document gives employees OPTIONAL recommended tips for handling suspicious emails rather than mandatory requirements?",
      options: ["Policy", "Standard", "Procedure", "Guideline"],
      answer: 3,
      rationale: "Guidelines are advisory best practices. Policies, Standards, and Procedures are mandatory."
    },
    {
      id: "q10", domain: 2, tag: "BC/DR",
      stem: "A business states it can tolerate losing at most 30 minutes of database transactions if a disaster hits. What metric does '30 minutes' represent?",
      options: ["Recovery Time Objective (RTO)", "Recovery Point Objective (RPO)", "Mean Time Between Failures (MTBF)", "Single Loss Expectancy (SLE)"],
      answer: 1,
      rationale: "RPO defines maximum acceptable DATA LOSS measured in time (determining how frequently backups/replication must run). RTO measures maximum acceptable downtime."
    },
    {
      id: "q11", domain: 2, tag: "Standards",
      stem: "'All production web APIs must enforce TLS 1.3 or higher.' This statement is an example of a security:",
      options: ["Guideline", "Standard", "Procedure", "Risk Acceptance"],
      answer: 1,
      rationale: "A Standard translates a broad policy into specific, mandatory, measurable technical rules (like TLS 1.3)."
    },
    {
      id: "q12", domain: 2, tag: "Due Diligence",
      stem: "Before signing a contract with a new cloud payroll vendor, a security analyst reviews their SOC 2 report and privacy policy. This activity is BEST described as:",
      options: ["Due Diligence", "Eradication", "Physical Security", "Non-repudiation"],
      answer: 0,
      rationale: "Due diligence is researching and verifying risks BEFORE making a decision or commitment. Due care is executing reasonable safeguards ongoing."
    },
    {
      id: "q13", domain: 2, tag: "BIA",
      stem: "Which activity is the primary purpose of a Business Impact Analysis (BIA)?",
      options: [
        "Scanning source code for buffer overflows",
        "Identifying critical business processes, outage impacts, and recovery priorities",
        "Blocking malicious IP addresses at the perimeter firewall",
        "Issuing digital certificates for internal web servers"
      ],
      answer: 1,
      rationale: "A BIA determines which business functions are most critical, estimates financial/operational impact of disruption, and establishes RPO/RTO priorities."
    },
    {
      id: "q14", domain: 2, tag: "Culture",
      stem: "Which outcome BEST indicates a healthy security reporting culture after an employee accidentally opens a phishing attachment?",
      options: [
        "They silently delete the email to avoid getting reprimanded",
        "They wait until the next annual training to mention it",
        "They report it immediately so SecOps can contain any impact fast",
        "They email the suspicious attachment to their team asking if it looks real"
      ],
      answer: 2,
      rationale: "Blameless, immediate reporting dramatically reduces attacker dwell time and lets the SOC isolate affected endpoints before lateral movement."
    },

    // DOMAIN 3 (7 Qs)
    {
      id: "q15", domain: 3, tag: "MFA",
      stem: "A banking app requires users to enter a password AND answer a secret childhood question. What type of authentication is this?",
      options: ["True Multi-Factor Authentication (MFA)", "Single-Factor Authentication", "Biometric Authentication", "Mandatory Access Control"],
      answer: 1,
      rationale: "Both a password and a security question are 'something you know' — using two items from the SAME factor category is still single-factor authentication."
    },
    {
      id: "q16", domain: 3, tag: "SoD",
      stem: "Why should the employee who creates a new vendor record in the finance system NOT also be allowed to approve wire payouts to that vendor?",
      options: ["Defense in Depth", "Separation of Duties (SoD)", "Availability", "Attribute-Based Access Control"],
      answer: 1,
      rationale: "Separation of Duties prevents fraud and single-person errors by requiring two distinct individuals to complete a critical workflow."
    },
    {
      id: "q17", domain: 3, tag: "Access Models",
      stem: "In a government research facility, access to classified blueprints is strictly enforced by the system comparing a user's clearance label against the document's label. Owners cannot override it. Which model is this?",
      options: ["DAC", "MAC", "RBAC", "Discretionary Sharing"],
      answer: 1,
      rationale: "Mandatory Access Control (MAC) uses system-enforced classification labels and clearances that individual owners cannot override."
    },
    {
      id: "q18", domain: 3, tag: "IAAA",
      stem: "After verifying a user's identity with SSO and a passkey, the cloud portal checks whether the user is allowed to delete production databases. Which IAAA step is this?",
      options: ["Identification", "Authentication", "Authorization", "Accounting"],
      answer: 2,
      rationale: "Authorization determines what an already-authenticated identity is permitted to access or do."
    },
    {
      id: "q19", domain: 3, tag: "Least Privilege",
      stem: "An intern is granted full domain administrator rights just to update one marketing spreadsheet. Which core IAM principle is violated?",
      options: ["Least Privilege", "Availability", "Non-repudiation", "Redundancy"],
      answer: 0,
      rationale: "Least Privilege dictates granting ONLY the minimal permissions needed for the job task, limiting potential accidental or malicious damage."
    },
    {
      id: "q20", domain: 3, tag: "ABAC",
      stem: "A policy states: 'Allow HR payroll access ONLY for users in the Payroll group, between 09:00 and 18:00, from a managed corporate laptop inside India.' Which model BEST describes this?",
      options: ["DAC", "MAC", "ABAC", "Single Sign-On"],
      answer: 2,
      rationale: "Attribute-Based Access Control (ABAC) evaluates multiple dynamic attributes (role, time, device posture, location) at access time."
    },
    {
      id: "q21", domain: 3, tag: "AI Agents",
      stem: "A team builds an AI support assistant that only needs to look up order status. Which IAM design is safest for its service account?",
      options: [
        "Grant global admin rights so it never fails on future features",
        "Hardcode a long-lived root password inside the source code",
        "Grant short-lived, read-only access scoped strictly to order-status records",
        "Share the lead developer's personal login token"
      ],
      answer: 2,
      rationale: "Non-human and AI agent identities should follow Least Privilege: narrow read-only scopes, short-lived credentials, and no hardcoded secrets."
    },

    // DOMAIN 4 (8 Qs)
    {
      id: "q22", domain: 4, tag: "Ports",
      stem: "Which protocol and default port are used for encrypted remote command-line administration of a Linux server?",
      options: ["Telnet (TCP 23)", "SSH (TCP 22)", "RDP (TCP 3389)", "HTTP (TCP 80)"],
      answer: 1,
      rationale: "SSH uses TCP port 22 and encrypts traffic. Telnet (23) and HTTP (80) transmit in plaintext; RDP (3389) is Windows remote desktop."
    },
    {
      id: "q23", domain: 4, tag: "Cloud",
      stem: "Under the Cloud Shared Responsibility Model, which responsibility ALWAYS remains with the customer across IaaS, PaaS, and SaaS?",
      options: [
        "Physical security of the data center building",
        "Hypervisor patching",
        "Data classification, user identities, and access permissions",
        "Maintaining backup generators for the cloud region"
      ],
      answer: 2,
      rationale: "You can outsource infrastructure management, but you ALWAYS own protecting your data, accounts, MFA, and access configurations."
    },
    {
      id: "q24", domain: 4, tag: "Segmentation",
      stem: "A company wants to host its public-facing web server so external visitors can reach it without having direct network access to the internal HR database. Where should the web server live?",
      options: ["Directly on the domain controller", "Inside a DMZ (screened subnet)", "On the executive Wi-Fi network", "On an air-gapped backup tape"],
      answer: 1,
      rationale: "A DMZ places internet-facing services in an isolated zone between the untrusted internet and the trusted internal LAN."
    },
    {
      id: "q25", domain: 4, tag: "Crypto",
      stem: "Why do websites use TLS with BOTH asymmetric and symmetric encryption?",
      options: [
        "Asymmetric encrypts the handshake/key exchange; symmetric encrypts the bulk traffic quickly",
        "Symmetric encryption is slower than asymmetric encryption",
        "Hashing replaces all encryption after login",
        "Asymmetric encryption does not use mathematical keys"
      ],
      answer: 0,
      rationale: "TLS combines the best of both: asymmetric crypto securely exchanges a session key, then fast symmetric crypto (like AES) protects the ongoing stream."
    },
    {
      id: "q26", domain: 4, tag: "IDS vs IPS",
      stem: "Which security control sits INLINE with network traffic and can actively drop malicious packets as they arrive?",
      options: ["Passive IDS", "IPS (Intrusion Prevention System)", "Log Archiver", "Security Awareness Poster"],
      answer: 1,
      rationale: "An IPS operates inline and actively blocks threats; an IDS listens passively on a mirrored port and only raises alerts."
    },
    {
      id: "q27", domain: 4, tag: "Hashing",
      stem: "A software vendor publishes a SHA-256 digest next to its installer download. What is the main purpose of verifying this digest after downloading?",
      options: ["Speeding up the download", "Compressing the installer", "Verifying file integrity (no tampering or corruption)", "Hiding the sender's IP address"],
      answer: 2,
      rationale: "Comparing the computed SHA-256 hash against the published digest verifies Integrity — even a single-bit change produces a completely different hash."
    },
    {
      id: "q28", domain: 4, tag: "OSI",
      stem: "At which OSI layer does a standard network router make forwarding decisions based on IP addresses?",
      options: ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 7 (Application)"],
      answer: 2,
      rationale: "Layer 3 (Network) handles logical IP addressing and routing across networks. Switches operate primarily at Layer 2 using MAC addresses."
    },
    {
      id: "q29", domain: 4, tag: "TCP vs UDP",
      stem: "Which characteristic distinguishes TCP from UDP?",
      options: [
        "TCP is connectionless and skips acknowledgments",
        "TCP establishes a reliable connection via a 3-way handshake",
        "UDP guarantees ordered delivery of every packet",
        "UDP is used for SSH and HTTPS by default"
      ],
      answer: 1,
      rationale: "TCP uses SYN → SYN-ACK → ACK for reliable, ordered delivery. UDP is connectionless and lower-overhead (commonly DNS queries, VoIP, live video)."
    },

    // DOMAIN 5 (6 Qs)
    {
      id: "q30", domain: 5, tag: "Incident Response",
      stem: "An analyst confirms a workstation is actively infected with ransomware and is trying to scan nearby file shares. What should happen NEXT?",
      options: [
        "Skip directly to Lessons Learned",
        "Contain the incident by isolating the workstation from the network",
        "Email the whole company asking them to inspect the infected PC",
        "Wipe the system immediately before scoping or preserving evidence"
      ],
      answer: 1,
      rationale: "After Detection & Analysis confirms an active incident, the next phase is Containment — isolating the host stops spread while preserving forensic evidence."
    },
    {
      id: "q31", domain: 5, tag: "Backups",
      stem: "Which setup best satisfies the 3-2-1 backup rule for ransomware protection?",
      options: [
        "3 copies of files saved in different folders on the same laptop SSD",
        "1 live copy + 1 NAS copy + 1 immutable off-site cloud backup copy",
        "2 synced cloud folders connected to the admin's always-on PC",
        "1 external USB drive left permanently plugged into the server"
      ],
      answer: 1,
      rationale: "3 copies total (live + 2 backups), 2 different media/platforms (NAS + cloud), and 1 off-site/immutable copy ransomware cannot encrypt or erase."
    },
    {
      id: "q32", domain: 5, tag: "SIEM",
      stem: "What is the primary value of deploying a SIEM platform?",
      options: [
        "Replacing all firewalls and encryption",
        "Aggregating and correlating logs across systems to detect threats faster",
        "Physically locking server room racks",
        "Writing employee job descriptions automatically"
      ],
      answer: 1,
      rationale: "A SIEM centralizes logs from servers, cloud, IAM, and network devices to spot patterns (like distributed brute-force attacks) that single-host logs miss."
    },
    {
      id: "q33", domain: 5, tag: "Social Engineering",
      stem: "Your finance lead receives an urgent voice call that sounds like the CEO asking for an immediate bank wire change — possibly an AI voice clone. What is the BEST defense?",
      options: [
        "Wire half the money first to be safe",
        "Verify the request out-of-band using the CEO's known phone number or internal chat",
        "Reply to the caller asking if they are an AI",
        "Turn off spam filters for executive emails"
      ],
      answer: 1,
      rationale: "Out-of-band verification using a pre-established, trusted channel defeats both traditional vishing and AI deepfake impersonation."
    },
    {
      id: "q34", domain: 5, tag: "Hardening",
      stem: "Which action is an example of system hardening?",
      options: [
        "Turning on every optional service 'just in case'",
        "Disabling unused ports, changing default credentials, and applying security baselines",
        "Giving all developers root SSH access with shared keys",
        "Delaying critical patches for 12 months without review"
      ],
      answer: 1,
      rationale: "Hardening shrinks attack surface by stripping unnecessary software/ports, removing defaults, and enforcing secure configuration baselines."
    },
    {
      id: "q35", domain: 5, tag: "IR Phase",
      stem: "After recovering from a phishing breach, the IR team holds a blameless meeting to document what worked, what slowed detection, and which controls need updating. Which phase is this?",
      options: ["Preparation", "Containment", "Eradication", "Post-Incident Activity (Lessons Learned)"],
      answer: 3,
      rationale: "Post-Incident Activity (Lessons Learned) feeds real operational findings back into Preparation to strengthen defenses against future incidents."
    }
  ],

  flashcards: [
    { id: "f1", domain: 1, tag: "Core", term: "CIA Triad", prompt: "What are the three foundational pillars of information security?", def: "Confidentiality (secret from unauthorized eyes), Integrity (accurate & unaltered), Availability (reachable when needed).", example: "Encrypted DB + SHA-256 checksums + multi-region failover." },
    { id: "f2", domain: 1, tag: "Core", term: "DAD Triad", prompt: "What is the opposite of the CIA Triad?", def: "Disclosure (loss of Confidentiality), Alteration (loss of Integrity), Destruction (loss of Availability).", example: "A data leak = Disclosure; tampering = Alteration; DDoS = Destruction." },
    { id: "f3", domain: 1, tag: "Formula", term: "SLE", prompt: "Single Loss Expectancy formula?", def: "SLE = Asset Value (AV) × Exposure Factor (EF). The expected monetary loss from ONE occurrence of a threat.", example: "$100,000 server × 30% damage = $30,000 SLE." },
    { id: "f4", domain: 1, tag: "Formula", term: "ALE", prompt: "Annualized Loss Expectancy formula?", def: "ALE = SLE × Annual Rate of Occurrence (ARO). Expected yearly financial loss before controls.", example: "$30,000 SLE × 0.5/yr = $15,000/yr ALE." },
    { id: "f5", domain: 1, tag: "Ethics", term: "ISC2 Canon 1", prompt: "What is the #1 highest-priority canon?", def: "Protect society, the common good, necessary public trust and confidence, and the infrastructure.", example: "Patient/public safety always beats employer convenience." },
    { id: "f6", domain: 1, tag: "Ethics", term: "4 Canons Order", prompt: "Name the priority sequence of the 4 Canons.", def: "1) Society → 2) Honor/Law → 3) Principals (employers/clients) → 4) Profession.", example: "When Canon 1 and Canon 3 conflict, Canon 1 wins." },
    { id: "f7", domain: 1, tag: "Control", term: "Deterrent Control", prompt: "How does a deterrent differ from a preventive control?", def: "A deterrent DISCOURAGES an attempt psychologically/visibly; a preventive control physically or technically BLOCKS it.", example: "Warning sign = Deterrent; locked mantrap = Preventive." },
    { id: "f8", domain: 1, tag: "Control", term: "Compensating Control", prompt: "When is a compensating control used?", def: "An alternative control implemented when the primary ideal control is infeasible or too costly.", example: "Isolating an unpatchable legacy machine in a strict VLAN." },
    { id: "f9", domain: 1, tag: "Security", term: "Non-repudiation", prompt: "What does non-repudiation guarantee?", def: "A sender or actor cannot credibly deny performing an action, usually proven via asymmetric digital signatures + audit logs.", example: "Signed software release using the publisher's private key." },
    { id: "f10", domain: 1, tag: "Privacy", term: "Data Minimization", prompt: "Define data minimization.", def: "Collect, process, and store only the personal data strictly necessary for a defined purpose — and delete it when no longer needed.", example: "Dropping guest checkout phone logs after 90 days." },

    { id: "f11", domain: 2, tag: "Docs", term: "Policy vs. Standard", prompt: "Which is high-level intent and which is measurable tech rules?", def: "Policy = high-level mandatory intent ('what/why'). Standard = mandatory specific measurable requirements.", example: "Policy: 'Encrypt laptops.' Standard: 'AES-256 full disk.'" },
    { id: "f12", domain: 2, tag: "Docs", term: "Procedure vs. Guideline", prompt: "Which document is optional?", def: "Procedure (SOP) = mandatory step-by-step instructions. Guideline = optional/advisory best-practice recommendations.", example: "Offboarding checklist (SOP) vs. password tips (Guideline)." },
    { id: "f13", domain: 2, tag: "BC/DR", term: "RPO", prompt: "Recovery Point Objective measures what?", def: "Maximum tolerable DATA LOSS measured in time — drives how frequently backups/replication run.", example: "RPO of 1 hour means backups at least hourly." },
    { id: "f14", domain: 2, tag: "BC/DR", term: "RTO", prompt: "Recovery Time Objective measures what?", def: "Maximum tolerable DOWNTIME measured in time to bring a service back online after a disruption.", example: "RTO of 4 hours means service restored within 4 hours." },
    { id: "f15", domain: 2, tag: "BC/DR", term: "BIA", prompt: "What is a Business Impact Analysis?", def: "Study identifying critical business processes, outage consequences, dependencies, and RPO/RTO targets.", example: "Ranking payroll ahead of the office coffee portal." },
    { id: "f16", domain: 2, tag: "Law", term: "Due Diligence vs. Due Care", prompt: "Tell these two apart in one line.", def: "Due Diligence = knowing/researching risk before acting. Due Care = actually taking reasonable steps to protect.", example: "Auditing a vendor (Diligence) vs. patching servers (Care)." },
    { id: "f17", domain: 2, tag: "Framework", term: "NIST CSF 2.0", prompt: "What are the 6 core functions?", def: "Govern, Identify, Protect, Detect, Respond, Recover.", example: "Govern wraps strategy, policy, and risk across the other 5." },

    { id: "f18", domain: 3, tag: "IAAA", term: "AuthN vs. AuthZ", prompt: "Authentication vs. Authorization?", def: "Authentication = proving who you are. Authorization = determining what you can access or do.", example: "Logging in with MFA (AuthN) vs. admin role check (AuthZ)." },
    { id: "f19", domain: 3, tag: "MFA", term: "3 Authentication Factors", prompt: "Name the 3 classic MFA categories.", def: "Something you KNOW (password), HAVE (hardware token/phone), ARE (biometrics). True MFA uses 2+ DIFFERENT categories.", example: "Passkey on phone + fingerprint/PIN = 2 distinct factors." },
    { id: "f20", domain: 3, tag: "Principle", term: "Least Privilege", prompt: "Define PoLP.", def: "Users, apps, and AI agents receive only the minimum permissions needed to perform their exact task.", example: "Read-only SQL account for a reporting dashboard." },
    { id: "f21", domain: 3, tag: "Principle", term: "Separation of Duties", prompt: "Why split critical tasks across people?", def: "Prevents fraud, abuse, and single-person mistakes by requiring independent verification or multiple approvals.", example: "Author ≠ Approver for production deploys or wires." },
    { id: "f22", domain: 3, tag: "Model", term: "RBAC vs. ABAC", prompt: "When does ABAC beat RBAC?", def: "RBAC grants access by job role. ABAC adds dynamic context like time, device posture, location, and sensitivity.", example: "Allow HR access only from managed laptops during work hours." },
    { id: "f23", domain: 3, tag: "Model", term: "DAC vs. MAC", prompt: "Owner-controlled vs. System-enforced?", def: "DAC = resource owner grants access. MAC = central OS/system enforces strict clearance labels.", example: "Shared Google Doc (DAC) vs. military Secret files (MAC)." },
    { id: "f24", domain: 3, tag: "Risk", term: "Privilege Creep", prompt: "How does privilege creep happen?", def: "Accumulating old permissions as a user changes teams without revoking prior access.", example: "Fixed by periodic access reviews and RBAC role swaps." },

    { id: "f25", domain: 4, tag: "Network", term: "DMZ (Screened Subnet)", prompt: "Purpose of a DMZ?", def: "Isolated buffer zone for public-facing services (web/mail) protecting the internal private LAN.", example: "If a public web server is compromised, LAN DBs remain segmented." },
    { id: "f26", domain: 4, tag: "Network", term: "IDS vs. IPS", prompt: "Key operational difference?", def: "IDS = passive monitoring & alerting. IPS = inline active blocking/prevention.", example: "IPS drops a known exploit packet before it reaches the server." },
    { id: "f27", domain: 4, tag: "Network", term: "TCP 3-Way Handshake", prompt: "Name the 3 packets.", def: "SYN → SYN-ACK → ACK. Establishes a reliable, ordered connection before sending data.", example: "Used by HTTPS (443), SSH (22), and SMTP (25)." },
    { id: "f28", domain: 4, tag: "Cloud", term: "IaaS / PaaS / SaaS", prompt: "Where does Customer responsibility stay constant?", def: "Data, identities/IAM, and access configurations remain the customer's responsibility in ALL three models.", example: "A public S3/GCS bucket is always a customer misconfiguration." },
    { id: "f29", domain: 4, tag: "Crypto", term: "Symmetric vs. Asymmetric", prompt: "Key count & speed difference?", def: "Symmetric (AES): 1 shared key, very fast. Asymmetric (RSA/ECC): public + private key pair, slower, enables signatures & key exchange.", example: "TLS uses asymmetric handshake + symmetric bulk encryption." },
    { id: "f30", domain: 4, tag: "Crypto", term: "Hashing", prompt: "Can you decrypt a SHA-256 hash?", def: "NO — hashing is one-way! It maps any input to a fixed-size fingerprint for integrity checks and salted passwords.", example: "Comparing installer checksums after downloading." },

    { id: "f31", domain: 5, tag: "IR", term: "6 IR Phases", prompt: "List the IR lifecycle in order.", def: "1) Preparation → 2) Detection & Analysis → 3) Containment → 4) Eradication → 5) Recovery → 6) Post-Incident (Lessons Learned).", example: "Isolate infected host (Contain) before removing malware (Eradicate)." },
    { id: "f32", domain: 5, tag: "Backups", term: "3-2-1 Backup Rule", prompt: "Break down 3-2-1.", def: "3 total copies, 2 different media/platforms, 1 off-site/immutable/air-gapped copy.", example: "Prod DB + local NAS + locked off-site cloud backup." },
    { id: "f33", domain: 5, tag: "SecOps", term: "SIEM", prompt: "What does SIEM stand for and do?", def: "Security Information and Event Management — collects, normalizes, and correlates logs across systems for alerting & investigation.", example: "Detecting impossible travel logins across VPN + SaaS." },
    { id: "f34", domain: 5, tag: "SecOps", term: "Hardening", prompt: "Goal of system hardening?", def: "Minimize attack surface by disabling unused ports/services, removing default passwords, patching, and applying CIS baselines.", example: "Disabling Telnet/FTP and enforcing SSH key-only logins." },
    { id: "f35", domain: 5, tag: "Threat", term: "Out-of-Band Verification", prompt: "How does it stop BEC & AI voice cloning?", def: "Confirm urgent money/credential requests through a separate, pre-verified communication channel.", example: "Calling the CFO's known office number instead of trusting the SMS." }
  ],

  srmModels: {
    onprem: [
      { layer: "Data & Classification", owner: "customer" },
      { layer: "Identities, Devices & IAM", owner: "customer" },
      { layer: "Application Code & Config", owner: "customer" },
      { layer: "OS, Patching & Runtime", owner: "customer" },
      { layer: "Virtualization & Network", owner: "customer" },
      { layer: "Physical Servers & DC Security", owner: "customer" }
    ],
    iaas: [
      { layer: "Data & Classification", owner: "customer" },
      { layer: "Identities, Devices & IAM", owner: "customer" },
      { layer: "Application Code & Config", owner: "customer" },
      { layer: "OS, Patching & Runtime", owner: "customer" },
      { layer: "Network Controls / Firewalls", owner: "shared" },
      { layer: "Physical Servers, Hypervisor & DC", owner: "provider" }
    ],
    paas: [
      { layer: "Data & Classification", owner: "customer" },
      { layer: "Identities, Devices & IAM", owner: "customer" },
      { layer: "Application Code & Config", owner: "shared" },
      { layer: "OS, Patching & Runtime", owner: "provider" },
      { layer: "Network Controls & Hypervisor", owner: "provider" },
      { layer: "Physical Servers & DC Security", owner: "provider" }
    ],
    saas: [
      { layer: "Data & Classification", owner: "customer" },
      { layer: "Identities, MFA & Sharing", owner: "shared" },
      { layer: "Application Code & Config", owner: "provider" },
      { layer: "OS, Patching & Runtime", owner: "provider" },
      { layer: "Network Controls & Hypervisor", owner: "provider" },
      { layer: "Physical Servers & DC Security", owner: "provider" }
    ]
  },

  controlsGame: [
    { text: "A biometric mantrap door at a data center entrance", cat: "Physical", fn: "Preventive", note: "Tangible barrier that physically stops tailgating." },
    { text: "SIEM alert triggered by 50 failed admin logins in 1 minute", cat: "Technical", fn: "Detective", note: "Software analyzes logs and alerts on suspicious activity." },
    { text: "Mandatory annual phishing & security awareness policy", cat: "Administrative", fn: "Preventive", note: "People/policy control intended to prevent mistakes." },
    { text: "'Warning: Area Monitored by CCTV' sign on a fence", cat: "Physical", fn: "Deterrent", note: "Discourages intrusion visually without physically blocking it." },
    { text: "Restoring encrypted servers from an immutable backup", cat: "Technical", fn: "Corrective", note: "Returns systems to working state after an incident." },
    { text: "Motion-activated CCTV cameras recording the server hall", cat: "Physical", fn: "Detective", note: "Physical device that spots/records events for review." },
    { text: "Employee background checks before onboarding", cat: "Administrative", fn: "Preventive", note: "HR/governance screening reduces insider risk up front." },
    { text: "Security guard patrolling the lobby perimeter", cat: "Physical", fn: "Deterrent", note: "Visible human presence discourages bad actors (also Detective)." },
    { text: "Automatic quarantine & malware removal by EDR", cat: "Technical", fn: "Corrective", note: "Actively removes/fixes the threat after detection." },
    { text: "Formal disciplinary policy for intentional data leaks", cat: "Administrative", fn: "Deterrent", note: "Policy consequences discourage malicious behavior." }
  ],

  portPairs: [
    { proto: "SSH / SFTP", port: "TCP 22 · Encrypted shell" },
    { proto: "DNS", port: "UDP/TCP 53 · Name lookup" },
    { proto: "HTTP", port: "TCP 80 · Plaintext web" },
    { proto: "HTTPS", port: "TCP 443 · TLS web" },
    { proto: "RDP", port: "TCP 3389 · Win remote" },
    { proto: "SMTP", port: "TCP 25 · Email send" },
    { proto: "LDAPS", port: "TCP 636 · Secure dir" },
    { proto: "NTP", port: "UDP 123 · Time sync" }
  ],

  cheatSheets: [
    {
      title: "ISC2 4 Canons (Strict Order)",
      kicker: "DOMAIN 1 · ETHICS",
      headers: ["Rank", "Mandatory Canon"],
      rows: [
        ["1", "Protect society, the common good, public trust & infrastructure"],
        ["2", "Act honorably, honestly, justly, responsibly, and legally"],
        ["3", "Provide diligent and competent service to principals"],
        ["4", "Advance and protect the profession"]
      ]
    },
    {
      title: "Risk & BC/DR Formulas",
      kicker: "DOMAINS 1 & 2",
      headers: ["Metric", "Meaning / Formula"],
      rows: [
        ["SLE", "AV × EF — expected loss from one incident"],
        ["ALE", "SLE × ARO — expected loss per year"],
        ["Safeguard Value", "(ALE₁ − ALE₂) − Annual Control Cost"],
        ["RPO", "Max acceptable DATA LOSS (backup frequency)"],
        ["RTO", "Max acceptable DOWNTIME (restore speed)"]
      ]
    },
    {
      title: "Common Ports Cheat Table",
      kicker: "DOMAIN 4 · NETWORK",
      headers: ["Port", "Protocol & Note"],
      rows: [
        ["22 / TCP", "SSH, SCP, SFTP (encrypted admin/transfer)"],
        ["23 / TCP", "Telnet (plaintext — avoid!)"],
        ["25 / TCP", "SMTP (mail transfer between servers)"],
        ["53 / UDP·TCP", "DNS (UDP queries, TCP zone transfers)"],
        ["80 / 443", "HTTP (plaintext) / HTTPS (TLS encrypted)"],
        ["123 / UDP", "NTP (log clock sync — critical for SIEM)"],
        ["389 / 636", "LDAP / LDAPS (directory auth)"],
        ["3389 / TCP", "RDP (Windows remote desktop — keep off internet)"]
      ]
    },
    {
      title: "Incident Response Lifecycle",
      kicker: "DOMAIN 5 · SECOPS",
      headers: ["Step", "Core Objective"],
      rows: [
        ["1. Preparation", "Playbooks, contacts, logging, tested backups"],
        ["2. Detection & Analysis", "Confirm alert, triage, define scope"],
        ["3. Containment", "Isolate host / disable account; stop spread"],
        ["4. Eradication", "Remove malware, patch root cause, reset creds"],
        ["5. Recovery", "Restore clean backups, verify & monitor"],
        ["6. Lessons Learned", "Blameless review & update controls"]
      ]
    },
    {
      title: "Encryption & Integrity",
      kicker: "DOMAIN 4 · CRYPTO",
      headers: ["Type", "Example & Key Use"],
      rows: [
        ["Symmetric", "AES-256 · 1 shared key · fast bulk data"],
        ["Asymmetric", "RSA / ECC · public + private key · exchange & sign"],
        ["Hashing", "SHA-256 · one-way digest · integrity checks"],
        ["Digital Sig", "Hash signed with sender's private key → non-repudiation"]
      ]
    },
    {
      title: "Governance Docs & Access Models",
      kicker: "DOMAINS 2 & 3",
      headers: ["Term", "Quick Anchor"],
      rows: [
        ["Policy / Standard", "Mandatory high-level / Mandatory specific"],
        ["Procedure / Guideline", "Mandatory steps / Optional advice"],
        ["DAC / MAC", "Owner decides / System clearance labels"],
        ["RBAC / ABAC", "Job role / Dynamic context attributes"]
      ]
    }
  ]
};
