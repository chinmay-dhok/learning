/* ==========================================================================
   ISC2 9-Certification Interactive Study Studio — Extra 8 Certifications
   100% original educational content mapped to official public ISC2 exam
   outlines (CC lives in data.js). Zero copyrighted VitalSource text.
   ========================================================================== */

window.ISC2_CERTS_EXTRA = {
  sscp: {
    id: "sscp",
    code: "SSCP",
    name: "Systems Security Certified Practitioner",
    shortName: "SSCP",
    tier: "Practitioner",
    format: "CAT · 2h",
    items: "100–125 Qs",
    pass: "700 / 1000",
    outlineNote: "7-domain operational security practitioner blueprint · Official exam at Pearson VUE",
    url: "https://www.isc2.org/certifications/sscp",
    lead: "Hands-on operational security across access controls, risk monitoring, incident response, cryptography, networking, and systems hardening.",
    strategy: [
      "Think like a hands-on security admin: execute controls accurately, maintain baselines, and respond fast.",
      "Know which operational tool solves each problem (NAC vs. WAF vs. SIEM vs. EDR vs. HIDS).",
      "Keep incident containment and forensic preservation ahead of hasty rebuilds.",
      "Memorize key crypto trade-offs: AES vs. RSA, symmetric key exchange, PKI revocation (CRL/OCSP)."
    ],
    domains: [
      {
        id: 1, code: "D1", title: "Security Concepts and Practices", short: "Concepts & Practices", weight: 16,
        colorHex: "#8ab4f8", badgeClass: "badge-cloud",
        summary: "Code of Ethics, security controls, change management, asset handling, and policy compliance in daily operations.",
        concepts: [{
          id: "sscp-d1-c1", title: "Change Management & Operational Ethics", tag: "Core",
          summary: "Most self-inflicted outages start from unreviewed changes, missed rollbacks, or bypassed maintenance windows.",
          bullets: [
            "Change lifecycle: Request → Impact Analysis → CAB Approval → Test → Schedule/Implement → Verify → Document (with Rollback plan).",
            "Asset handling: Label, encrypt, track custody, and sanitize (crypto-erase/degauss/shred) before decommissioning.",
            "ISC2 Canons still govern every operational choice — society and safety always come first."
          ],
          example: "Before updating firewall rules on a Friday, an engineer tests rules in staging, gets peer sign-off, schedules a maintenance window, and snapshots the previous config for instant rollback.",
          trap: "Emergency changes still need post-implementation documentation and review — never skip records permanently."
        }]
      },
      {
        id: 2, code: "D2", title: "Access Controls", short: "Access Controls", weight: 15,
        colorHex: "#c58af9", badgeClass: "badge-ai",
        summary: "IAAA, SSO/federation (SAML, OAuth, OIDC), Kerberos, RADIUS/TACACS+, MFA, and lifecycle provisioning.",
        concepts: [{
          id: "sscp-d2-c1", title: "Federation, RADIUS & TACACS+", tag: "High-Yield",
          summary: "Operational IAM hinges on separating authentication, authorization, and accounting cleanly across enterprise systems.",
          bullets: [
            "SAML 2.0 (XML): Enterprise browser SSO; OAuth 2.0: delegated API authorization; OIDC: authentication layer on top of OAuth.",
            "RADIUS: UDP, encrypts password only, combines AuthN + AuthZ (common for Wi-Fi/VPN).",
            "TACACS+: TCP 49, encrypts full packet, separates A/A/A (common for router/switch admin commands).",
            "Kerberos: Ticket-based SSO (AS → TGT → TGS → Service Ticket) relying on synchronized clocks (NTP)."
          ],
          example: "A network team picks TACACS+ over RADIUS for core switches so they can log every CLI command and restrict junior engineers from running reload commands.",
          trap: "OAuth 2.0 is for AUTHORIZATION (delegated access tokens), NOT authentication by itself — add OIDC for identity."
        }]
      },
      {
        id: 3, code: "D3", title: "Risk Identification, Monitoring & Analysis", short: "Risk & Monitoring", weight: 15,
        colorHex: "#fdd663", badgeClass: "badge-grc",
        summary: "Vulnerability scanning, SIEM/log correlation, continuous monitoring, threat feeds, and risk prioritization.",
        concepts: [{
          id: "sscp-d3-c1", title: "Vulnerability Scanning vs. Penetration Testing", tag: "High-Yield",
          summary: "Regular scanning finds known exposures continuously; pen testing actively validates exploitability under scope.",
          bullets: [
            "Authenticated scan: Logs in to check local patch levels, configs, and missing KBs (far fewer false negatives).",
            "Unauthenticated scan: Sees only externally exposed ports/banners like an attacker.",
            "CVSS scores technical severity, but business criticality + active exploitation (e.g., CISA KEV) drives true patch priority.",
            "SIEM correlation links firewall, IAM, DNS, and endpoint logs using synchronized UTC timestamps."
          ],
          example: "A CVSS 9.8 bug on an isolated offline lab machine may wait behind a CVSS 8.1 actively exploited flaw on an internet-facing VPN gateway."
        }]
      },
      {
        id: 4, code: "D4", title: "Incident Response and Recovery", short: "IR & Recovery", weight: 14,
        colorHex: "#f28b82", badgeClass: "badge-app",
        summary: "IR lifecycle execution, evidence volatility order, chain of custody, forensic imaging, and BCP/DR site choices.",
        concepts: [{
          id: "sscp-d4-c1", title: "Order of Volatility & DR Sites", tag: "Must Know",
          summary: "Capture fleeting evidence first before pulling plugs, and match recovery site cost to your RTO.",
          bullets: [
            "Order of Volatility (RFC 3227): CPU registers/cache → RAM & active network connections → Temp/swap → Disk → Remote logs → Archival backups.",
            "Chain of Custody: Document who collected, transferred, stored, and analyzed every piece of evidence with SHA-256 hashes.",
            "Cold site (empty space, cheapest, slowest) → Warm site (power/racks/partial hardware) → Hot site (live data synced, fastest, costliest)."
          ],
          example: "To preserve in-memory fileless malware on a compromised server, dump RAM before powering down or wiping the OS."
        }]
      },
      {
        id: 5, code: "D5", title: "Cryptography", short: "Cryptography", weight: 9,
        colorHex: "#7dd3fc", badgeClass: "badge-cloud",
        summary: "Symmetric/asymmetric algorithms, PKI & certificates, CRL vs. OCSP, key lifecycle, and secure protocols.",
        concepts: [{
          id: "sscp-d5-c1", title: "PKI & Certificate Revocation", tag: "Core",
          summary: "Digital certificates bind public keys to verified identities via Certificate Authorities (CAs).",
          bullets: [
            "CA issues/signs X.509 certificates; RA (Registration Authority) verifies requester identity beforehand.",
            "CRL (Certificate Revocation List): Periodically downloaded list of revoked serial numbers (can be stale).",
            "OCSP: Real-time status lookup (good/revoked/unknown); OCSP stapling lets servers attach signed proof for privacy & speed.",
            "PFS (Perfect Forward Secrecy): Ephemeral session keys ensure leaking a server's long-term key doesn't decrypt past traffic."
          ],
          example: "When a web server's private key is exposed, immediately revoke its cert through the CA and reissue with a brand-new key pair."
        }]
      },
      {
        id: 6, code: "D6", title: "Network and Communications Security", short: "Network Security", weight: 16,
        colorHex: "#81c995", badgeClass: "badge-code",
        summary: "OSI/TCP-IP, routing/switching defenses, NAC, wireless (WPA3), VPNs (IPsec/TLS), DNSSEC, and DDoS mitigation.",
        concepts: [{
          id: "sscp-d6-c1", title: "802.1X, WPA3 & IPsec VPN Modes", tag: "High-Yield",
          summary: "Layer 2–4 defenses stop rogue devices, eavesdropping, and spoofing inside both wired and wireless networks.",
          bullets: [
            "802.1X (NAC): Forces supplicants to authenticate via authenticator (switch/AP) against an auth server (RADIUS) before LAN access.",
            "WPA3: Replaces vulnerable PSK handshake with SAE (Simultaneous Authentication of Equals) to block offline dictionary attacks.",
            "IPsec: AH (integrity/auth only, NO encryption) vs. ESP (encryption + integrity + auth). Transport mode (payload) vs. Tunnel mode (full packet)."
          ],
          example: "Using IPsec ESP in Tunnel Mode connects two branch office firewalls securely across the public internet."
        }]
      },
      {
        id: 7, code: "D7", title: "Systems and Application Security", short: "Systems & AppSec", weight: 15,
        colorHex: "#f9ab00", badgeClass: "badge-grc",
        summary: "Endpoint hardening, malware defense, sandboxing, patch management, container/virtualization basics, and cloud security.",
        concepts: [{
          id: "sscp-d7-c1", title: "Endpoint Defense, Virtualization & Containers", tag: "Core",
          summary: "Protecting operating systems, containers, and apps cuts off attacker execution paths post-phishing.",
          bullets: [
            "Application Allowlisting (Whitelisting): Permits only approved binaries — much stronger than blocklisting against unknown malware.",
            "Type 1 Hypervisor (bare-metal, e.g., ESXi) vs. Type 2 (hosted on desktop OS).",
            "VM Escape: Rare critical flaw breaking out of guest OS to compromise the hypervisor and sibling VMs.",
            "Containers share the host kernel — keep base images minimal, scan layers, and avoid running containers as root."
          ],
          example: "Locking point-of-sale kiosks with application allowlisting stops unauthorized executables even if a USB stick is plugged in."
        }]
      }
    ],
    questions: [
      { id: "sscp-q1", domain: 2, tag: "AAA", stem: "Which AAA protocol uses TCP port 49, encrypts the entire payload, and separates authentication, authorization, and accounting for granular network-device CLI control?", options: ["RADIUS", "TACACS+", "SNMPv2", "ICMP"], answer: 1, rationale: "TACACS+ runs over TCP 49, encrypts the whole packet, and decouples A/A/A — making it ideal for router/switch administration." },
      { id: "sscp-q2", domain: 4, tag: "Forensics", stem: "Following RFC 3227 Order of Volatility, which evidence source should an incident responder capture FIRST from a live compromised server?", options: ["Archival tape backups", "Local hard disk partition", "CPU cache and RAM contents", "Printed firewall logs"], answer: 2, rationale: "CPU registers/cache and RAM vanish immediately when power is lost, so volatile data is captured before disks or archives." },
      { id: "sscp-q3", domain: 5, tag: "PKI", stem: "Which mechanism lets a browser check a certificate's revocation status in real time without downloading an entire CRL file?", options: ["OCSP", "CBC", "ARP", "DHCP"], answer: 0, rationale: "Online Certificate Status Protocol (OCSP) queries revocation status on demand for a single certificate (often stapled by the server)." },
      { id: "sscp-q4", domain: 6, tag: "IPsec", stem: "Two branch offices need to encrypt and authenticate entire IP packets traversing the public internet between VPN gateways. Which IPsec configuration fits BEST?", options: ["AH in Transport Mode", "ESP in Tunnel Mode", "Telnet over NAT", "WPA2 Personal"], answer: 1, rationale: "ESP provides encryption + integrity, and Tunnel Mode wraps the entire original IP packet between gateways." },
      { id: "sscp-q5", domain: 3, tag: "Vuln Mgmt", stem: "Why do authenticated vulnerability scans generally outperform unauthenticated scans for internal patch management?", options: ["They require zero network connectivity", "They inspect local OS packages and configs directly, uncovering missing patches invisible from outside", "They exploit production databases automatically", "They replace backups"], answer: 1, rationale: "Credentialed scans check installed software versions and registry/config settings directly, eliminating blind spots." },
      { id: "sscp-q6", domain: 1, tag: "Change Mgmt", stem: "An emergency firewall fix is applied at 2 AM during an active outage. What MUST still happen afterward?", options: ["Delete the ticket so auditors don't see it", "Complete documentation, peer review, and verification under change management", "Disable logging permanently", "Skip testing in staging forever"], answer: 1, rationale: "Emergency changes bypass pre-window delays, never post-change documentation, auditability, or review." },
      { id: "sscp-q7", domain: 7, tag: "Endpoint", stem: "Which endpoint control is MOST effective at preventing unknown, brand-new ransomware executables from running on hospital kiosks?", options: ["Disabling screen locks", "Application allowlisting (whitelisting)", "Static signature-only AV updated monthly", "Allowing local admin rights"], answer: 1, rationale: "Allowlisting permits only explicitly approved binaries/hashes, blocking unknown executables by default." }
    ],
    flashcards: [
      { id: "sscp-f1", domain: 2, tag: "IAM", term: "RADIUS vs. TACACS+", prompt: "Transport, encryption scope, and AAA separation?", def: "RADIUS = UDP, password-only encryption, combines AuthN+AuthZ. TACACS+ = TCP 49, full packet encryption, separates A/A/A.", example: "RADIUS for Wi-Fi; TACACS+ for switch CLI." },
      { id: "sscp-f2", domain: 4, tag: "Forensics", term: "Order of Volatility", prompt: "What disappears fastest on a compromised machine?", def: "Registers/cache → RAM/routing/ARP tables → temp files → disk → remote logs → backups.", example: "Capture memory dump before shutting down." },
      { id: "sscp-f3", domain: 5, tag: "Crypto", term: "CRL vs. OCSP", prompt: "How do clients verify revoked certificates?", def: "CRL = batch list of revoked certs. OCSP = real-time single-cert status check (stapling improves speed & privacy).", example: "Revoked CA cert flagged immediately via OCSP." },
      { id: "sscp-f4", domain: 6, tag: "Network", term: "IPsec AH vs. ESP", prompt: "Which one provides confidentiality?", def: "AH = integrity & authentication only (no encryption). ESP = encryption + integrity + authentication.", example: "Site-to-site VPNs use ESP Tunnel Mode." },
      { id: "sscp-f5", domain: 6, tag: "Wi-Fi", term: "WPA3 SAE", prompt: "What attack does SAE block compared to WPA2-PSK?", def: "Simultaneous Authentication of Equals defeats offline dictionary cracking of captured 4-way handshakes.", example: "Modern enterprise & home Wi-Fi protection." },
      { id: "sscp-f6", domain: 2, tag: "Auth", term: "OAuth 2.0 vs. OIDC", prompt: "Authorization vs. Authentication?", def: "OAuth 2.0 delegates API authorization (access tokens). OpenID Connect (OIDC) layers user authentication (ID tokens) on top.", example: "'Sign in with Google' uses OIDC." },
      { id: "sscp-f7", domain: 7, tag: "Virtualization", term: "VM Escape", prompt: "Why is VM escape so severe?", def: "An attacker breaks out of one isolated guest VM directly into the hypervisor, threatening every VM on that host.", example: "Mitigate with hypervisor patching & strict isolation." }
    ],
    cheatSheets: [
      { title: "AAA Protocols & Federation", kicker: "DOMAIN 2 · IAM", headers: ["Protocol", "Core Role"], rows: [["RADIUS", "UDP 1812/1813 · Wi-Fi/VPN · Password encrypted"], ["TACACS+", "TCP 49 · Device CLI · Full packet encrypted"], ["SAML 2.0", "XML enterprise browser SSO"], ["OAuth 2.0 / OIDC", "Delegated API AuthZ / Identity AuthN"], ["Kerberos", "TCP/UDP 88 · Ticket SSO (needs NTP)"]] },
      { title: "DR Site Recovery Speed", kicker: "DOMAIN 4 · RECOVERY", headers: ["Site Type", "Readiness & Cost"], rows: [["Cold Site", "Power/HVAC shell only · Days/weeks · $"], ["Warm Site", "Hardware present, stale data · Hours/days · $$"], ["Hot Site", "Live mirrored systems · Minutes · $$$$"]] }
    ]
  },

  cissp: {
    id: "cissp",
    code: "CISSP",
    name: "Certified Information Systems Security Professional",
    shortName: "CISSP",
    tier: "Executive / Senior",
    format: "CAT · 3h",
    items: "100–150 Qs",
    pass: "700 / 1000",
    outlineNote: "Active April 2024 outline (8 domains). Note: ISC2 announced an updated outline effective April 15, 2027.",
    url: "https://www.isc2.org/certifications/cissp",
    lead: "The gold-standard managerial security credential spanning governance, asset security, architecture, networks, IAM, testing, SecOps, and SDLC.",
    strategy: [
      "Think like a CISO / Risk Advisor — NOT a keyboard troubleshooter. Align decisions to business risk, policy, and ROI.",
      "Human life & safety always override assets, uptime, and revenue.",
      "Ask: 'What solves the ROOT process problem?' over 'Which gadget patches the symptom?'",
      "Watch for qualifier words: FIRST, BEST, MOST, LEAST, PRIMARY, EXCEPT."
    ],
    domains: [
      {
        id: 1, code: "D1", title: "Security and Risk Management", short: "Risk Mgmt", weight: 16,
        colorHex: "#fdd663", badgeClass: "badge-grc",
        summary: "Ethics, governance alignment, risk analysis, legal/regulatory compliance, privacy, threat modeling, supply chain risk, and BCP.",
        concepts: [{
          id: "cissp-d1-c1", title: "Security Governance, Risk & Due Care", tag: "Must Know",
          summary: "Senior leaders align security programs to business objectives, risk appetite, and defensible fiduciary duty.",
          bullets: [
            "Risk frameworks: NIST RMF (Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor), ISO 31000, COSO.",
            "Due Diligence (prudent investigation) vs. Due Care (prudent action).",
            "Scoping BCP: Get executive sponsorship FIRST → BIA → Recovery strategy → Develop/Test plan (checklist, tabletop, parallel, full interruption).",
            "Supply Chain Risk (SCRM): SBOMs, vendor SOC 2/ISO audits, right-to-audit clauses, third-party breach SLAs."
          ],
          example: "Before approving a merger, conducting a security/privacy assessment of the target's codebase and contracts is Due Diligence."
        }]
      },
      {
        id: 2, code: "D2", title: "Asset Security", short: "Asset Security", weight: 10,
        colorHex: "#8ab4f8", badgeClass: "badge-cloud",
        summary: "Data classification, ownership roles, retention, privacy, remanence/sanitization, and scoping security controls.",
        concepts: [{
          id: "cissp-d2-c1", title: "Data Roles & Sanitization Methods", tag: "High-Yield",
          summary: "Every dataset needs an accountable owner — IT never decides business classification alone.",
          bullets: [
            "Data Owner (business exec): Classifies data, approves access policy, bears accountability.",
            "Data Custodian (IT/Ops): Implements backups, encryption, and ACLs per owner's policy.",
            "Data Controller (determines why/how PII is processed) vs. Processor (acts on controller's instructions).",
            "Sanitization (NIST SP 800-88): Clear (logical overwrite) → Purge (degauss/crypto-erase, resists lab recovery) → Destroy (shred/incinerate)."
          ],
          example: "For SSDs where wear-leveling blocks traditional overwrites, use Crypto-Erase (destroy the encryption key) or physical destruction."
        }]
      },
      {
        id: 3, code: "D3", title: "Security Architecture and Engineering", short: "Architecture", weight: 13,
        colorHex: "#c58af9", badgeClass: "badge-ai",
        summary: "Security models (Bell-LaPadula, Biba, Clark-Wilson), cryptography, physical security, fire suppression, and trusted computing.",
        concepts: [{
          id: "cissp-d3-c1", title: "Classic Formal Security Models", tag: "Exam Classic",
          summary: "Know which formal model protects Confidentiality vs. Integrity — it shows up constantly.",
          bullets: [
            "Bell-LaPadula (Confidentiality): No Read Up (Simple Security), No Write Down (*-Property).",
            "Biba (Integrity): No Read Down, No Write Up (stops low-integrity data tainting high-integrity).",
            "Clark-Wilson (Commercial Integrity): Users change data only through well-formed transactions + separation of duties.",
            "Brewer-Nash (Chinese Wall): Dynamic conflict-of-interest separation (e.g., consulting for competing banks)."
          ],
          example: "In Bell-LaPadula, a Secret user can read Confidential/Secret, write Secret/Top Secret, but cannot leak Secret down to Unclassified."
        }]
      },
      {
        id: 4, code: "D4", title: "Communication and Network Security", short: "Network Sec", weight: 13,
        colorHex: "#81c995", badgeClass: "badge-code",
        summary: "Zero Trust network architecture, micro-segmentation, SDN/SASE, TLS, VoIP/email security, and layered perimeter controls.",
        concepts: [{
          id: "cissp-d4-c1", title: "Zero Trust, SASE & Email Auth", tag: "High-Yield",
          summary: "Modern networks eliminate implicit trust based on IP subnet or office walls.",
          bullets: [
            "NIST SP 800-207 Zero Trust: Policy Decision Point (PDP) + Policy Enforcement Point (PEP) verify every request dynamically.",
            "SPF (authorizes sending IPs) + DKIM (cryptographic signature) + DMARC (alignment & quarantine/reject policy).",
            "Converged networks: Isolate VoIP/OT/IoT traffic onto dedicated VLANs with strict QoS and ACLs."
          ],
          example: "Setting DMARC to p=reject after verifying SPF and DKIM alignment blocks spoofed invoices from forging your corporate domain."
        }]
      },
      {
        id: 5, code: "D5", title: "Identity and Access Management (IAM)", short: "IAM", weight: 13,
        colorHex: "#7dd3fc", badgeClass: "badge-cloud",
        summary: "Identity lifecycle, federation (SAML/OIDC), PAM, biometric metrics (FAR/FRR/CER), and Kerberos/OAuth attacks.",
        concepts: [{
          id: "cissp-d5-c1", title: "Biometric Accuracy & CER", tag: "High-Yield",
          summary: "Balancing security strictness against user friction comes down to error rates.",
          bullets: [
            "Type 1 Error — FRR (False Rejection Rate): Valid user wrongly blocked (hurts convenience).",
            "Type 2 Error — FAR (False Acceptance Rate): Impostor wrongly let in (hurts security — worse!).",
            "CER / EER (Crossover Error Rate): Point where FAR = FRR. LOWER CER = MORE accurate biometric system."
          ],
          example: "Tuning a fingerprint scanner stricter lowers FAR (better security) but raises FRR (more retries for employees)."
        }]
      },
      {
        id: 6, code: "D6", title: "Security Assessment and Testing", short: "Assessment", weight: 12,
        colorHex: "#f9ab00", badgeClass: "badge-grc",
        summary: "Audit independence, SOC 1/2/3 reports, SAST/DAST/IAST, fuzzing, code reviews, and penetration testing governance.",
        concepts: [{
          id: "cissp-d6-c1", title: "SOC Reports & Testing Types", tag: "Core",
          summary: "Match the right independent audit report to the stakeholder reading it.",
          bullets: [
            "SOC 1: Financial reporting controls (ICFR). SOC 2: Trust Services Criteria (Security, Availability, Processing Integrity, Confidentiality, Privacy).",
            "Type I = point-in-time design snapshot. Type II = operating effectiveness tested over 6–12 months (stronger).",
            "SOC 3 = Public summary version of SOC 2 (no confidential control details).",
            "SAST (white-box static code) vs. DAST (black-box runtime) vs. Fuzzing (malformed random inputs to crash/expose flaws)."
          ],
          example: "Always request a vendor's SOC 2 Type II report (not just Type I) to verify controls worked continuously over time."
        }]
      },
      {
        id: 7, code: "D7", title: "Security Operations", short: "SecOps", weight: 13,
        colorHex: "#f28b82", badgeClass: "badge-app",
        summary: "Investigations, e-discovery, evidence rules, logging/SOAR, disaster recovery testing, and personnel safety.",
        concepts: [{
          id: "cissp-d7-c1", title: "DR Testing Hierarchy & Legal Holds", tag: "High-Yield",
          summary: "An untested DR plan fails during a real crisis — escalate test realism safely.",
          bullets: [
            "Test order (lowest → highest disruption): Checklist Review → Structured Walkthrough → Tabletop → Simulation → Parallel (live backup without cutting prod) → Full Interruption (cuts prod — highest risk!).",
            "Legal Hold: Immediately suspend normal deletion/retention schedules once litigation is reasonably anticipated.",
            "SOAR automates repeatable playbooks (enrich IP, open ticket, isolate host pending analyst approval)."
          ],
          example: "A Parallel test spins up the DR site and runs real workloads beside production, validating failover without risking an outage."
        }]
      },
      {
        id: 8, code: "D8", title: "Software Development Security", short: "Software Sec", weight: 10,
        colorHex: "#81c995", badgeClass: "badge-code",
        summary: "SSDLC models, DevSecOps shift-left, OWASP Top 10, API security, threat modeling (STRIDE), and database ACID/integrity.",
        concepts: [{
          id: "cissp-d8-c1", title: "SSDLC, STRIDE & Shift-Left", tag: "Core",
          summary: "Fixing a design flaw in requirements costs a fraction of patching it in production.",
          bullets: [
            "STRIDE Threat Modeling: Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege.",
            "Parameterized queries / prepared statements stop SQL injection completely.",
            "Output encoding + CSP prevent Cross-Site Scripting (XSS); anti-CSRF tokens/SameSite cookies mitigate CSRF.",
            "Database integrity: Referential integrity, ACID transactions, polyinstantiation (prevents inference in multilevel DBs)."
          ],
          example: "Embedding SAST, secrets scanning, and SCA directly into PR checks catches hardcoded tokens before code merges."
        }]
      }
    ],
    questions: [
      { id: "cissp-q1", domain: 1, tag: "BCP", stem: "Your board approves launching a Business Continuity Plan. What should you do FIRST?", options: ["Buy a hot site immediately", "Conduct a Business Impact Analysis (BIA) after confirming scope and executive charter", "Run a full-interruption failover test", "Rewrite every firewall rule"], answer: 1, rationale: "BCP follows: Charter/Scope → BIA → Strategy → Plan Development → Testing/Maintenance. Never spend on hot sites before quantifying impact." },
      { id: "cissp-q2", domain: 2, tag: "Data Roles", stem: "Who is ultimately accountable for assigning the classification label (e.g., Confidential vs. Public) to a payroll database?", options: ["Database Administrator", "Data Owner (senior business executive)", "Network Engineer", "Cloud Storage Vendor"], answer: 1, rationale: "The Data Owner determines classification and policy based on business risk. Custodians implement technical safeguards." },
      { id: "cissp-q3", domain: 3, tag: "Models", stem: "Which formal security model enforces 'No Read Up, No Write Down' to protect confidentiality?", options: ["Biba", "Bell-LaPadula", "Clark-Wilson", "Brewer-Nash"], answer: 1, rationale: "Bell-LaPadula focuses on Confidentiality; Biba flips the rules (No Read Down, No Write Up) for Integrity." },
      { id: "cissp-q4", domain: 5, tag: "Biometrics", stem: "When comparing three biometric systems for a sensitive vault, which metric best indicates highest overall accuracy?", options: ["Highest FRR", "Highest FAR", "Lowest Crossover Error Rate (CER)", "Longest enrollment time"], answer: 2, rationale: "CER (where FAR equals FRR) measures overall biometric accuracy — the lower the CER, the better." },
      { id: "cissp-q5", domain: 6, tag: "Audits", stem: "Which third-party assurance report is MOST appropriate for a security team evaluating a SaaS vendor's ongoing controls over the past 12 months?", options: ["SOC 1 Type I", "SOC 2 Type II", "SOC 3 marketing brochure", "Self-attested spreadsheet"], answer: 1, rationale: "SOC 2 Type II covers Trust Services Criteria and verifies operating effectiveness over a review period (typically 6–12 months)." },
      { id: "cissp-q6", domain: 7, tag: "DR Testing", stem: "Which disaster recovery test processes real transactions at the recovery site while keeping the primary site live to avoid risking an outage?", options: ["Checklist review", "Tabletop exercise", "Parallel test", "Full-interruption test"], answer: 2, rationale: "Parallel testing validates full recovery capability without shutting down primary production." },
      { id: "cissp-q7", domain: 8, tag: "AppSec", stem: "What is the single most effective coding defense against SQL Injection vulnerabilities?", options: ["Base64 encoding SQL errors", "Parameterized queries (prepared statements)", "Hiding the login page URL", "Increasing firewall bandwidth"], answer: 1, rationale: "Prepared statements strictly separate SQL code structure from user-supplied data values." },
      { id: "cissp-q8", domain: 4, tag: "Email Auth", stem: "Which DNS-based protocol tells receiving mail servers to quarantine or reject messages that fail SPF/DKIM alignment?", options: ["DMARC", "NTP", "SNMP", "SSH"], answer: 0, rationale: "DMARC builds on SPF and DKIM to enforce alignment and specify handling policy (none, quarantine, reject)." }
    ],
    flashcards: [
      { id: "cissp-f1", domain: 3, tag: "Models", term: "Bell-LaPadula vs. Biba", prompt: "Confidentiality vs. Integrity axioms?", def: "Bell-LaPadula (C): No Read Up, No Write Down. Biba (I): No Read Down, No Write Up.", example: "BLP prevents leaks; Biba prevents corruption." },
      { id: "cissp-f2", domain: 2, tag: "Roles", term: "Owner vs. Custodian", prompt: "Who classifies vs. who implements?", def: "Data Owner (exec) classifies & accepts risk; Data Custodian (IT) applies backups, encryption, and ACLs.", example: "CFO owns payroll; DBA administers the DB." },
      { id: "cissp-f3", domain: 2, tag: "Sanitize", term: "Clear vs. Purge vs. Destroy", prompt: "NIST SP 800-88 sanitization levels?", def: "Clear = logical overwrite. Purge = resists advanced lab recovery (degauss/crypto-erase). Destroy = physical destruction.", example: "Crypto-erase SSDs; shred paper/drives." },
      { id: "cissp-f4", domain: 5, tag: "Biometrics", term: "Type 1 (FRR) vs. Type 2 (FAR)", prompt: "Which error is worse for security?", def: "Type 1 (FRR) blocks valid user. Type 2 (FAR) admits impostor — far worse for security. Lower CER = better.", example: "High-security vaults minimize FAR." },
      { id: "cissp-f5", domain: 6, tag: "Audits", term: "SOC 2 Type I vs. Type II", prompt: "Snapshot vs. Period of time?", def: "Type I assesses control design at ONE date. Type II verifies operating effectiveness over 6–12 months.", example: "Prefer Type II for critical SaaS vendors." },
      { id: "cissp-f6", domain: 7, tag: "DR", term: "Parallel vs. Full-Interruption", prompt: "Which shuts down primary prod?", def: "Parallel runs DR beside live prod. Full-Interruption shuts down primary prod completely (highest risk).", example: "Parallel tests validate safely." },
      { id: "cissp-f7", domain: 8, tag: "AppSec", term: "STRIDE", prompt: "Name all 6 threat categories.", def: "Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege.", example: "Maps directly to CIA + AuthN + AuthZ + Non-repudiation." }
    ],
    cheatSheets: [
      { title: "Formal Security Models", kicker: "DOMAIN 3 · ARCH", headers: ["Model", "Goal & Key Rule"], rows: [["Bell-LaPadula", "Confidentiality · NRU / NWD"], ["Biba", "Integrity · NRD / NWU"], ["Clark-Wilson", "Commercial Integrity · Well-formed tx + SoD"], ["Brewer-Nash", "Conflict of interest (Chinese Wall)"]] },
      { title: "STRIDE → Security Property", kicker: "DOMAIN 8 · APPSEC", headers: ["Threat", "Violates"], rows: [["Spoofing", "Authentication"], ["Tampering", "Integrity"], ["Repudiation", "Non-repudiation"], ["Info Disclosure", "Confidentiality"], ["Denial of Service", "Availability"], ["Elevation of Priv.", "Authorization"]] }
    ]
  },

  ccsp: {
    id: "ccsp",
    code: "CCSP",
    name: "Certified Cloud Security Professional",
    shortName: "CCSP",
    tier: "Cloud Specialty",
    format: "CAT · 3h",
    items: "100–150 Qs",
    pass: "700 / 1000",
    outlineNote: "Official outline effective August 1, 2026 (6 domains).",
    url: "https://www.isc2.org/certifications/ccsp",
    lead: "Deep cloud architecture, data lifecycle protection, platform/container security, cloud AppSec, cloud SecOps, and multi-jurisdictional legal/privacy compliance.",
    strategy: [
      "Master the Shared Responsibility Matrix — cloud never removes customer accountability for data, IAM, or config.",
      "Know cloud data security deeply (it's the heaviest domain at 20%!): crypto-shredding, tokenization, KMS vs. HSM, DSPM.",
      "Think cloud-native: ephemerality, API-first IAM, immutable infrastructure, multi-tenant isolation risks.",
      "Understand cross-border data sovereignty, vendor lock-in/lock-out, and right-to-audit constraints."
    ],
    domains: [
      {
        id: 1, code: "D1", title: "Cloud Concepts, Architecture and Design", short: "Cloud Arch", weight: 17,
        colorHex: "#8ab4f8", badgeClass: "badge-cloud",
        summary: "Cloud characteristics, service/deployment models, multi-tenancy, vendor lock-in vs. lock-out, and secure cloud design principles.",
        concepts: [{
          id: "ccsp-d1-c1", title: "NIST 5 Characteristics & Lock-In vs. Lock-Out", tag: "High-Yield",
          summary: "Cloud architecture trades capital hardware ownership for elastic API-driven services — bringing unique portability risks.",
          bullets: [
            "NIST 5 characteristics: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.",
            "Vendor Lock-In: Hard to migrate away due to proprietary APIs/formats/egress costs.",
            "Vendor Lock-Out: Unable to recover your data because the provider goes bankrupt, suffers outages, or suspends your tenant."
          ],
          example: "Mitigate lock-in by containerizing workloads (Kubernetes), using Terraform/IaC, and keeping portable backup formats off-provider."
        }]
      },
      {
        id: 2, code: "D2", title: "Cloud Data Security", short: "Cloud Data", weight: 20,
        colorHex: "#c58af9", badgeClass: "badge-ai",
        summary: "Heaviest CCSP domain! Data lifecycle, crypto-shredding, HSM/KMS, masking/tokenization, DLP, and legal e-discovery.",
        concepts: [{
          id: "ccsp-d2-c1", title: "Tokenization, Masking & Crypto-Shredding", tag: "Must Know",
          summary: "Since you cannot physically shred a shared cloud SSD, cryptographic control becomes your primary data-destruction tool.",
          bullets: [
            "Crypto-Shredding (Crypto-Erasure): Destroy the unique encryption keys protecting data so leftover ciphertext is permanently unreadable.",
            "Tokenization: Replace sensitive values (PAN) with non-sensitive placeholders stored in a separate vault (great for PCI scope reduction).",
            "Key Separation: Store/manage keys separately from the cloud data itself (BYOK/HYOK/external HSM) so a CSP subpoena doesn't expose plaintext."
          ],
          example: "When a GDPR customer invokes Right to Erasure across immutable backups, destroying their per-tenant DEK crypto-shreds their records everywhere."
        }]
      },
      {
        id: 3, code: "D3", title: "Cloud Platform and Infrastructure Security", short: "Platform & Infra", weight: 17,
        colorHex: "#81c995", badgeClass: "badge-code",
        summary: "Virtualization/hypervisor hardening, SDN, cloud storage types, containers/serverless, and cloud BC/DR architecture.",
        concepts: [{
          id: "ccsp-d3-c1", title: "Storage Encryption & Ephemeral Security", tag: "Core",
          summary: "Cloud storage security matches the storage type — object, block, or file.",
          bullets: [
            "Object Storage (S3/GCS/Blob): File/bucket policies, public-access blocks, object lock (WORM), server/client-side encryption.",
            "Block/Volume Storage: Virtual disk attached to VMs — encrypt volumes and snapshots.",
            "Micro-segmentation / Security Groups: Default-deny east-west traffic between workloads."
          ],
          example: "Enable organization-wide Public Access Prevention on cloud object buckets so no developer can accidentally expose PII."
        }]
      },
      {
        id: 4, code: "D4", title: "Cloud Application Security", short: "Cloud AppSec", weight: 16,
        colorHex: "#f28b82", badgeClass: "badge-app",
        summary: "API security, CI/CD & DevSecOps, software supply chain (SBOM), IAM federation, WAF/WAAP, and AI workload protection.",
        concepts: [{
          id: "ccsp-d4-c1", title: "API Security, Serverless & CASB", tag: "High-Yield",
          summary: "In the cloud, APIs are the front door — enforce authentication, rate limits, and schema validation at every endpoint.",
          bullets: [
            "OWASP API threats: BOLA (Broken Object Level AuthZ — checking IDs!), broken auth, excessive data exposure, missing rate limits.",
            "CASB (Cloud Access Security Broker): Visibility, Shadow IT discovery, DLP, and policy enforcement between users and SaaS apps.",
            "Serverless reduces OS patching burden, but shifts focus sharply to IAM scopes, event injection, and dependency risks."
          ],
          example: "Verifying the JWT's user ID owns the requested `/orders/{id}` record stops BOLA attacks on cloud APIs."
        }]
      },
      {
        id: 5, code: "D5", title: "Cloud Security Operations", short: "Cloud SecOps", weight: 17,
        colorHex: "#f9ab00", badgeClass: "badge-grc",
        summary: "CSPM/CWPP/CNAPP, centralized cloud logging, immutable infrastructure, cloud forensics, and BC/DR multi-region failover.",
        concepts: [{
          id: "ccsp-d5-c1", title: "Immutable Infra & Cloud Forensics", tag: "Core",
          summary: "Don't SSH into prod VMs to patch or debug — replace instances from hardened golden images and automate forensics.",
          bullets: [
            "CSPM flags misconfigurations (open buckets, wildcard IAM); CWPP protects VMs/containers/serverless runtime.",
            "Cloud Forensics challenge: You rarely get physical drive access — snapshot volumes, export VPC flow logs, and preserve API audit trails (CloudTrail/Audit Logs) in a locked forensic account."
          ],
          example: "On compromise detection, an automated playbook snapshots the VM disk, revokes instance role tokens, and isolates its security group."
        }]
      },
      {
        id: 6, code: "D6", title: "Legal, Risk and Compliance", short: "Legal & GRC", weight: 13,
        colorHex: "#fdd663", badgeClass: "badge-grc",
        summary: "Data residency/sovereignty, GDPR/HIPAA/PCI in cloud, e-discovery, international jurisdictions, SLAs, and audit scope.",
        concepts: [{
          id: "ccsp-d6-c1", title: "Data Sovereignty & CSP Contracts", tag: "High-Yield",
          summary: "Cloud servers span borders; local laws follow the data's physical storage location AND the data subject's residence.",
          bullets: [
            "Data Residency (where data sits) vs. Data Sovereignty (which country's laws govern it).",
            "SLAs should cover uptime, incident notification windows, exit/data portability, right-to-audit (or SOC 2/ISO 27017), and sanitization on termination."
          ],
          example: "A European retailer configures region-pinning policies to keep EU customer records strictly inside EU cloud regions."
        }]
      }
    ],
    questions: [
      { id: "ccsp-q1", domain: 2, tag: "Destruction", stem: "Because customers cannot physically shred shared cloud SSDs, which technique BEST ensures data becomes unrecoverable across snapshots and backups?", options: ["Renaming the bucket", "Crypto-shredding (destroying the encryption keys)", "Turning off billing alerts", "Deleting local browser cache"], answer: 1, rationale: "Crypto-shredding renders encrypted ciphertext mathematically unreadable everywhere that key was used." },
      { id: "ccsp-q2", domain: 1, tag: "Risk", stem: "A SaaS vendor abruptly shuts down and locks customers out of their hosted CRM records. Which cloud risk occurred?", options: ["Vendor Lock-Out", "CSRF", "Port Scanning", "DNSSEC failure"], answer: 0, rationale: "Lock-Out = inability to access data due to CSP bankruptcy, outage, or account dispute. Lock-In = difficulty migrating due to proprietary tech." },
      { id: "ccsp-q3", domain: 4, tag: "APIs", stem: "A user changes `/api/invoices/104` to `/api/invoices/105` and views another customer's invoice. Which OWASP API vulnerability is this?", options: ["Broken Object Level Authorization (BOLA)", "DDoS", "Weak TLS cipher", "ARP Poisoning"], answer: 0, rationale: "BOLA occurs when APIs fail to verify that the authenticated caller owns or is permitted to access the requested object ID." },
      { id: "ccsp-q4", domain: 5, tag: "SecOps", stem: "Which cloud security tool continuously detects public storage buckets, open SSH security groups, and overly permissive IAM roles?", options: ["CSPM (Cloud Security Posture Management)", "HVAC monitor", "UPS battery", "Load balancer"], answer: 0, rationale: "CSPM monitors cloud control-plane configurations for drift and misconfigurations continuously." },
      { id: "ccsp-q5", domain: 6, tag: "Legal", stem: "Keeping customer personal data stored inside a country so it remains subject to that country's privacy laws addresses:", options: ["Data Sovereignty / Residency", "Hypervisor Escape", "RAID striping", "Latency jitter"], answer: 0, rationale: "Data sovereignty relates to which jurisdiction's laws govern stored/processed data." },
      { id: "ccsp-q6", domain: 3, tag: "Arch", stem: "Which security control limits lateral east-west movement if one cloud container or VM is compromised?", options: ["Flat single VPC allowing all-to-all traffic", "Micro-segmentation / least-privilege security groups", "Disabling audit logs", "Shared root API keys"], answer: 1, rationale: "Default-deny micro-segmentation isolates workloads so attackers cannot freely pivot across internal services." }
    ],
    flashcards: [
      { id: "ccsp-f1", domain: 1, tag: "Risk", term: "Lock-In vs. Lock-Out", prompt: "Migration friction vs. lost access?", def: "Lock-In = hard to leave due to proprietary APIs/costs. Lock-Out = CSP failure/bankruptcy blocks access to your data.", example: "Use IaC + off-cloud backups." },
      { id: "ccsp-f2", domain: 2, tag: "Data", term: "Crypto-Shredding", prompt: "How to securely sanitize cloud data?", def: "Destroy encryption keys protecting the dataset so ciphertext remaining on multi-tenant drives is unreadable.", example: "Meets erasure duties without physical drive access." },
      { id: "ccsp-f3", domain: 2, tag: "Keys", term: "KMS vs. External HSM (HYOK)", prompt: "Who controls root key access?", def: "Standard KMS stores keys inside the CSP. HYOK/external HSM keeps keys outside CSP control for max sovereignty.", example: "Prevents CSP from decrypting customer plaintext." },
      { id: "ccsp-f4", domain: 4, tag: "Tool", term: "CASB", prompt: "Primary job of a CASB?", def: "Sits between users and cloud/SaaS apps for Shadow IT discovery, DLP, threat protection, and policy enforcement.", example: "Blocks sensitive uploads to unsanctioned file hosts." },
      { id: "ccsp-f5", domain: 5, tag: "Tool", term: "CSPM vs. CWPP", prompt: "Control plane vs. workload runtime?", def: "CSPM audits cloud configs/IAM misconfigurations. CWPP protects OS/container/serverless workloads at runtime.", example: "CNAPP combines both into one platform." },
      { id: "ccsp-f6", domain: 6, tag: "Legal", term: "ISO/IEC 27017 vs. 27018", prompt: "Cloud security vs. cloud PII privacy?", def: "27017 = cloud-specific security controls. 27018 = protection of PII in public clouds acting as processors.", example: "Check both in vendor due diligence." }
    ],
    cheatSheets: [
      { title: "Cloud Security Tools Map", kicker: "DOMAINS 4 & 5", headers: ["Acronym", "Focus Area"], rows: [["CASB", "SaaS visibility, Shadow IT & DLP"], ["CSPM", "Misconfigs, open buckets, IAM drift"], ["CWPP", "VM/container/serverless runtime protection"], ["CNAPP", "Unified CSPM + CWPP + CIEM"]] },
      { title: "Data Protection Techniques", kicker: "DOMAIN 2 · DATA", headers: ["Method", "Best Use"], rows: [["Tokenization", "PCI scope reduction (vault lookup)"], ["Masking", "Hiding PII in dev/test or UI screens"], ["Crypto-Shred", "Secure erasure across cloud backups"], ["BYOK / HYOK", "Customer control of encryption keys"]] }
    ]
  },

  cgrc: {
    id: "cgrc",
    code: "CGRC",
    name: "Certified in Governance, Risk and Compliance",
    shortName: "CGRC",
    tier: "GRC Specialty",
    format: "Linear · 3h",
    items: "125 Qs",
    pass: "700 / 1000",
    outlineNote: "7-domain GRC & RMF lifecycle outline (formerly CAP).",
    url: "https://www.isc2.org/certifications/cgrc",
    lead: "End-to-end governance, system scoping, control selection, implementation, audit assessment, authorization decisions, and continuous compliance maintenance.",
    strategy: [
      "Master the NIST RMF flow (Prepare → Categorize → Select → Implement → Assess → Authorize → Monitor) — CGRC maps almost 1:1 to it.",
      "Separate roles cleanly: Authorizing Official (AO) accepts residual risk; ISSO maintains controls; Assessor (SCA) validates independently.",
      "Focus on evidence quality: Inquiry/Interview, Examine, Test — never accept verbal 'yes' as sufficient audit proof.",
      "Know POA&Ms (Plan of Action & Milestones) for tracking open remediation gaps with owners and due dates."
    ],
    domains: [
      { id: 1, code: "D1", title: "Security & Privacy GRC Program", short: "GRC Program", weight: 16, colorHex: "#fdd663", badgeClass: "badge-grc", summary: "Governance charters, risk appetite, roles (AO, ISSO, System Owner, SCA), legal/privacy mandates, and enterprise risk registers.", concepts: [{ id: "cgrc-d1-c1", title: "Key RMF & Governance Roles", tag: "Must Know", summary: "Independent separation between builders, operators, assessors, and risk acceptors makes governance credible.", bullets: ["Authorizing Official (AO): Senior exec with authority to formally accept residual risk and grant ATO.", "System Owner: Owns system budget, mission, and security plan execution.", "Security Control Assessor (SCA): Independent party testing controls without self-grading bias."], example: "An IT manager cannot sign off their own ATO — only the AO can formally accept residual business risk." }] },
      { id: 2, code: "D2", title: "Scope of the System", short: "System Scope", weight: 10, colorHex: "#8ab4f8", badgeClass: "badge-cloud", summary: "Defining authorization boundaries, data flows, information types, FIPS 199 impact levels (Low/Moderate/High), and interconnections.", concepts: [{ id: "cgrc-d2-c1", title: "High-Water Mark Categorization", tag: "High-Yield", summary: "System impact equals the highest impact among Confidentiality, Integrity, and Availability.", bullets: ["FIPS 199: If C=Low, I=Moderate, A=High → overall system impact = HIGH (high-water mark).", "Boundary diagrams map every API, SaaS dependency, and interconnection (ISA/MOU required)."], example: "An ER uptime system with C=Low, I=Moderate, A=High gets classified as High impact." }] },
      { id: 3, code: "D3", title: "Selection & Approval of Controls", short: "Control Select", weight: 14, colorHex: "#c58af9", badgeClass: "badge-ai", summary: "Framework selection (NIST 800-53, ISO 27001), control baselines, tailoring, overlays, and common/inherited vs. hybrid controls.", concepts: [{ id: "cgrc-d3-c1", title: "Inherited, Hybrid & System-Specific Controls", tag: "Core", summary: "Avoid duplicating work by reusing enterprise and cloud provider controls properly.", bullets: ["Common/Inherited: Provided once (e.g., physical DC badge access from cloud provider).", "System-Specific: Implemented solely for one app.", "Hybrid: Partially inherited + partially configured by the system team (e.g., IAM/SSO)."], example: "A cloud app inherits DC fire suppression (Common) and configures app-level MFA rules (Hybrid)." }] },
      { id: 4, code: "D4", title: "Implementation of Controls", short: "Implement", weight: 17, colorHex: "#81c995", badgeClass: "badge-code", summary: "Heaviest CGRC domain! Executing controls, documenting SSP (System Security Plan), privacy notices, and compensating controls.", concepts: [{ id: "cgrc-d4-c1", title: "System Security Plan (SSP) & Documentation", tag: "High-Yield", summary: "If it isn't documented accurately in the SSP, assessors treat it as unimplemented or inconsistent.", bullets: ["SSP captures boundary, roles, environment, and EXACT implementation details for every control.", "Compensating controls require justification explaining why baseline control isn't feasible and equal protection achieved."], example: "An up-to-date SSP accelerates audits by giving assessors clear trace paths to configs and SOPs." }] },
      { id: 5, code: "D5", title: "Assessment / Audit of Controls", short: "Assess / Audit", weight: 16, colorHex: "#f28b82", badgeClass: "badge-app", summary: "Assessment plans, independence, sampling, Examine/Interview/Test methods, findings, and SAR (Security Assessment Report).", concepts: [{ id: "cgrc-d5-c1", title: "3 Assessment Methods (NIST 800-53A)", tag: "Must Know", summary: "Combine document review, interviews, and hands-on tests for defensible audit assurance.", bullets: ["Examine: Inspect policies, SSP, logs, screenshots, configs.", "Interview: Question control owners to verify understanding & day-to-day execution.", "Test: Execute real checks (login attempt, backup restore, port scan) to confirm control operates as designed."], example: "Asking 'Do you do backups?' isn't enough — Examine the policy, Interview ops, and Test a live restore." }] },
      { id: 6, code: "D6", title: "System Compliance", short: "Compliance", weight: 14, colorHex: "#7dd3fc", badgeClass: "badge-cloud", summary: "Security authorization packages (SSP + SAR + POA&M), ATO / IATO / DATO decisions, and formal residual risk acceptance.", concepts: [{ id: "cgrc-d6-c1", title: "Authorization Decisions & POA&Ms", tag: "High-Yield", summary: "Three core artifacts drive the AO's decision: SSP, SAR, and POA&M.", bullets: ["ATO (Authorization to Operate): Approved residual risk; system may run.", "DATO (Denial of Authorization to Operate): Unacceptable risk; must not operate.", "POA&M: Tracks every open finding, severity, milestone, owner, resources, and target closure date."], example: "When a medium gap remains after audit, the AO may grant a conditional ATO tied to a 60-day POA&M milestone." }] },
      { id: 7, code: "D7", title: "Compliance Maintenance", short: "Maintenance", weight: 13, colorHex: "#f9ab00", badgeClass: "badge-grc", summary: "Continuous monitoring (ISCM), configuration drift, annual reassessments, SLA tracking, and system decommissioning.", concepts: [{ id: "cgrc-d7-c1", title: "ISCM & Ongoing Authorization", tag: "Core", summary: "Compliance is continuous, not a once-every-3-years binder exercise.", bullets: ["ISCM tracks automated telemetry (vuln scans, EDR coverage, IAM review completion) against thresholds.", "Significant system changes (new region, major API) trigger impact assessment and targeted reassessment."], example: "Quarterly dashboards alert the AO automatically if critical patch SLA slips below 95%." }] }
    ],
    questions: [
      { id: "cgrc-q1", domain: 2, tag: "FIPS 199", stem: "A system is rated Confidentiality = Low, Integrity = Moderate, Availability = High. Using the high-water mark principle, what is its overall security categorization?", options: ["Low", "Moderate", "High", "Undefined"], answer: 2, rationale: "High-water mark assigns the system the single highest impact level among C, I, and A (here: High)." },
      { id: "cgrc-q2", domain: 6, tag: "Authorization", stem: "Who holds formal authority to accept residual risk and grant an Authorization to Operate (ATO)?", options: ["External Pen Tester", "Authorizing Official (AO)", "Helpdesk Lead", "Junior ISSO"], answer: 1, rationale: "Only the senior Authorizing Official (AO) can formally accept residual risk on behalf of the organization." },
      { id: "cgrc-q3", domain: 5, tag: "Audit", stem: "Which trio represents the three standard control assessment methods?", options: ["Buy, Build, Borrow", "Examine, Interview, Test", "Plan, Do, Ignore", "Copy, Paste, Sign"], answer: 1, rationale: "NIST SP 800-53A defines Examine (artifacts), Interview (people), and Test (active verification)." },
      { id: "cgrc-q4", domain: 3, tag: "Controls", stem: "A SaaS team relies on the cloud vendor for physical data center security while configuring its own MFA policies. What control types are those respectively?", options: ["Inherited (Common) and Hybrid/System-Specific", "Both Detective", "Both Obsolete", "Physical and Deterrent"], answer: 0, rationale: "Physical DC security is inherited from the provider; MFA combines platform features with customer configuration." },
      { id: "cgrc-q5", domain: 6, tag: "Artifacts", stem: "Which document tracks open audit weaknesses, assigned remediation owners, and target completion dates?", options: ["POA&M", "NDAs", "BGP Table", "TLS Cert"], answer: 0, rationale: "Plan of Action & Milestones (POA&M) tracks findings until verified closed." },
      { id: "cgrc-q6", domain: 4, tag: "SSP", stem: "Which document serves as the central blueprint describing the system boundary and how each required security control is implemented?", options: ["System Security Plan (SSP)", "DNS Zone File", "Marketing Deck", "Incident Poster"], answer: 0, rationale: "The SSP provides the comprehensive implementation record that assessors evaluate against." },
      { id: "cgrc-q7", domain: 7, tag: "ISCM", stem: "When a major new payment API is added to an already-authorized platform, what should happen FIRST?", options: ["Skip all review until the next 3-year audit", "Perform a security impact analysis to assess whether controls/reassessment are needed", "Delete old POA&Ms", "Disable logging"], answer: 1, rationale: "Continuous monitoring requires evaluating significant changes before deployment to maintain valid authorization." }
    ],
    flashcards: [
      { id: "cgrc-f1", domain: 1, tag: "RMF", term: "7 NIST RMF Steps", prompt: "Name them in exact sequence.", def: "Prepare → Categorize → Select → Implement → Assess → Authorize → Monitor.", example: "CGRC domains mirror this lifecycle end to end." },
      { id: "cgrc-f2", domain: 2, tag: "Scope", term: "High-Water Mark", prompt: "Rule for overall FIPS 199 impact?", def: "Overall system impact equals the highest rating across Confidentiality, Integrity, and Availability.", example: "Low + Low + High = High." },
      { id: "cgrc-f3", domain: 5, tag: "Audit", term: "SAR", prompt: "What is a Security Assessment Report?", def: "Independent report produced by the SCA detailing test results, findings, and recommended mitigations.", example: "Key input alongside SSP and POA&M for ATO." },
      { id: "cgrc-f4", domain: 6, tag: "Risk", term: "POA&M", prompt: "Purpose of a POA&M?", def: "Tracks open vulnerabilities/gaps with severity, owner, resources, milestones, and due dates.", example: "Reviewed monthly during compliance maintenance." },
      { id: "cgrc-f5", domain: 6, tag: "Decision", term: "ATO vs. DATO", prompt: "Difference between these outcomes?", def: "ATO = approved to operate (residual risk accepted). DATO = denied; unacceptable risk, must remediate first.", example: "Only the AO issues these decisions." },
      { id: "cgrc-f6", domain: 1, tag: "Role", term: "SCA Independence", prompt: "Why must the assessor be independent?", def: "Prevents conflict of interest — teams should not grade their own security controls.", example: "Internal audit or accredited 3rd party." }
    ],
    cheatSheets: [
      { title: "RMF Core Package Trio", kicker: "DOMAIN 6 · COMPLIANCE", headers: ["Artifact", "Purpose"], rows: [["SSP", "Boundary + exact control implementation details"], ["SAR", "Independent test findings & recommendations"], ["POA&M", "Open gap tracker, owners & target dates"]] },
      { title: "Assessment Methods", kicker: "DOMAIN 5 · AUDIT", headers: ["Method", "Action"], rows: [["Examine", "Review docs, logs, configs, screenshots"], ["Interview", "Verify staff process awareness"], ["Test", "Hands-on execution (restore, scan, access)"]] }
    ]
  },

  csslp: {
    id: "csslp",
    code: "CSSLP",
    name: "Certified Secure Software Lifecycle Professional",
    shortName: "CSSLP",
    tier: "AppSec Specialty",
    format: "Linear · 3h",
    items: "125 Qs",
    pass: "700 / 1000",
    outlineNote: "8-domain secure SDLC blueprint from requirements through supply chain.",
    url: "https://www.isc2.org/certifications/csslp",
    lead: "Building security into every phase of software delivery — requirements, threat modeling, secure coding, testing, CI/CD, and software supply chain integrity.",
    strategy: [
      "Shift-Left wins every time: catch flaws during requirements and design when fix cost is lowest.",
      "Know OWASP Top 10 defenses cold (injection, XSS, CSRF, SSRF, broken access control, insecure deserialization).",
      "Domain 8 (Supply Chain) is heavily modern: SBOMs, SCA, signing artifacts, SLSA, third-party/open-source governance.",
      "Balance Waterfall vs. Agile/DevSecOps gates — embed automated security checks directly in CI/CD."
    ],
    domains: [
      { id: 1, code: "D1", title: "Secure Software Concepts", short: "Concepts", weight: 12, colorHex: "#8ab4f8", badgeClass: "badge-cloud", summary: "CIA/AAA in software, secure design principles (fail securely, economy of mechanism, open design).", concepts: [{ id: "csslp-d1-c1", title: "Saltzer & Schroeder Design Principles", tag: "Must Know", summary: "Timeless principles keep software resilient even when bugs slip through.", bullets: ["Fail-Safe Defaults (deny by default on exceptions).", "Economy of Mechanism (simpler code = fewer hidden bugs).", "Open Design (never rely on security by obscurity)."], example: "If an auth service times out, fail CLOSED (deny access) rather than letting the request pass through." }] },
      { id: 2, code: "D2", title: "Secure Software Lifecycle Management", short: "SDLC Mgmt", weight: 11, colorHex: "#fdd663", badgeClass: "badge-grc", summary: "Security gates across Agile/Waterfall/DevSecOps, security champions, metrics, and risk acceptance in releases.", concepts: [{ id: "csslp-d2-c1", title: "DevSecOps Security Gates", tag: "Core", summary: "Automate fast checks on every PR and run deeper scans on release branches.", bullets: ["Pre-commit: secret scanning. PR CI: SAST + SCA + linting. Staging: DAST + IAST. Release: signing + container scan."], example: "Fail builds on newly introduced critical CVEs while tracking legacy backlog with SLA dates." }] },
      { id: 3, code: "D3", title: "Secure Software Requirements", short: "Requirements", weight: 13, colorHex: "#c58af9", badgeClass: "badge-ai", summary: "Functional vs. non-functional security requirements, misuse/abuse cases, privacy-by-design, and data classification.", concepts: [{ id: "csslp-d3-c1", title: "Abuse Cases & Security Stories", tag: "High-Yield", summary: "Write how attackers will break a feature right next to how users will use it.", bullets: ["User story: 'Reset password via email.' Abuse case: 'Attacker brute-forces reset token or enumerates valid emails.'"], example: "Capture rate-limiting and constant-time token checks before sprint coding starts." }] },
      { id: 4, code: "D4", title: "Secure Software Architecture & Design", short: "Arch & Design", weight: 15, colorHex: "#81c995", badgeClass: "badge-code", summary: "Heaviest CSSLP domain! Threat modeling (STRIDE/PASTA), trust boundaries, microservices, zero-trust APIs, and defense-in-depth.", concepts: [{ id: "csslp-d4-c1", title: "Threat Modeling Data-Flow Diagrams", tag: "Must Know", summary: "Map actors, processes, data stores, and trust boundaries — then enumerate threats systematically.", bullets: ["Focus heaviest review where data crosses a trust boundary (browser → API, service → DB, external webhook → worker)."], example: "Flagging missing JWT validation on an internal microservice added inside a shared cluster." }] },
      { id: 5, code: "D5", title: "Secure Software Implementation", short: "Coding", weight: 14, colorHex: "#f28b82", badgeClass: "badge-app", summary: "Input validation, output encoding, parameterized queries, memory safety, secrets management, and secure error handling.", concepts: [{ id: "csslp-d5-c1", title: "Injection, XSS, SSRF & Secrets", tag: "High-Yield", summary: "Treat every external input as hostile until strictly validated and contextually encoded.", bullets: ["Allowlist validation beats blocklisting. Parameterized queries stop SQLi. Contextual output encoding + CSP stop XSS.", "SSRF defense: block internal metadata IPs (169.254.169.254) and allowlist egress domains."], example: "Never commit API keys to Git — inject short-lived tokens from a secrets manager at runtime." }] },
      { id: 6, code: "D6", title: "Secure Software Testing", short: "Testing", weight: 14, colorHex: "#f9ab00", badgeClass: "badge-grc", summary: "SAST, DAST, IAST, fuzzing, regression testing, code review, and triaging false positives.", concepts: [{ id: "csslp-d6-c1", title: "SAST vs. DAST vs. IAST vs. Fuzzing", tag: "High-Yield", summary: "Layer complementary scanners because no single analyzer sees every flaw class.", bullets: ["SAST: Reads source without running app. DAST: Attacks running app black-box. IAST: Runtime sensor inside app. Fuzzing: Random malformed inputs."], example: "Run SAST in PRs, DAST against staging, and fuzz binary parsers." }] },
      { id: 7, code: "D7", title: "Deployment, Operations & Maintenance", short: "Deploy & Ops", weight: 11, colorHex: "#7dd3fc", badgeClass: "badge-cloud", summary: "Secure builds, IaC hardening, runtime monitoring, patching, vulnerability disclosure, and end-of-life sunsetting.", concepts: [{ id: "csslp-d7-c1", title: "Release Integrity & EOL Sunsetting", tag: "Core", summary: "Verify deployed binaries match signed source commits and retire legacy endpoints cleanly.", bullets: ["Enforce signed commits, immutable containers, blue/green rollbacks, and formal deprecation schedules."], example: "Decommission unused v1 APIs so they don't become unpatched shadow attack paths." }] },
      { id: 8, code: "D8", title: "Secure Software Supply Chain", short: "Supply Chain", weight: 10, colorHex: "#8ab4f8", badgeClass: "badge-cloud", summary: "SBOM (CycloneDX/SPDX), SCA, dependency pinning, license compliance, open-source vetting, and build-pipeline provenance.", concepts: [{ id: "csslp-d8-c1", title: "SBOMs, SCA & Build Provenance", tag: "Must Know", summary: "Modern apps inherit 70–90% third-party code — track every transitive dependency.", bullets: ["SBOM (CycloneDX/SPDX): Machine-readable ingredient list of packages and versions.", "SCA flags known CVEs & license risks in dependencies. Pin lockfiles and verify checksums/signatures."], example: "When a zero-day hits a popular logging library, query SBOMs to locate affected apps in minutes instead of weeks." }] }
    ],
    questions: [
      { id: "csslp-q1", domain: 1, tag: "Design", stem: "An application's authorization microservice crashes during checkout. To uphold Fail-Safe Defaults, what should the app do?", options: ["Allow the checkout automatically", "Deny access safely and log the error", "Grant temporary admin access", "Redirect to an unencrypted endpoint"], answer: 1, rationale: "Fail-safe defaults mandate failing closed (denying access) whenever a security check cannot complete." },
      { id: "csslp-q2", domain: 3, tag: "Requirements", stem: "Writing scenarios describing how an attacker might abuse a password-reset flow during planning is called creating:", options: ["Abuse / Misuse Cases", "RAID stripes", "DNS PTR records", "Release notes"], answer: 0, rationale: "Abuse cases capture attacker goals early so mitigations become explicit security requirements." },
      { id: "csslp-q3", domain: 5, tag: "SSRF", stem: "A URL-fetcher feature lets users pull preview images from any address, risking access to cloud metadata `169.254.169.254`. Which flaw is this?", options: ["SSRF (Server-Side Request Forgery)", "Buffer Overflow", "Clickjacking", "SQL Truncation"], answer: 0, rationale: "SSRF tricks the server into making internal requests. Fix with strict egress allowlists and IMDSv2." },
      { id: "csslp-q4", domain: 6, tag: "Testing", stem: "Which testing method feeds massive volumes of malformed or unexpected inputs into an app to uncover crashes and parsing bugs?", options: ["Fuzzing", "Peer walkthrough", "Checklist audit", "Social engineering"], answer: 0, rationale: "Fuzz testing discovers edge-case stability and memory-safety issues automatically." },
      { id: "csslp-q5", domain: 8, tag: "Supply Chain", stem: "Which artifact gives security teams an instant machine-readable inventory of all open-source and transitive libraries inside a release?", options: ["SBOM (Software Bill of Materials)", "Acceptable Use Policy", "DHCP Lease Table", "SSL Handshake"], answer: 0, rationale: "SBOMs (SPDX/CycloneDX) dramatically accelerate incident response when new library CVEs drop." },
      { id: "csslp-q6", domain: 4, tag: "Threat Model", stem: "On a Data-Flow Diagram (DFD), which locations deserve the highest scrutiny during threat modeling?", options: ["Code comments", "Trust boundaries where data moves between zones of different privilege", "CSS color variables", "Print margins"], answer: 1, rationale: "Risks concentrate where untrusted inputs cross into trusted processing or storage zones." }
    ],
    flashcards: [
      { id: "csslp-f1", domain: 1, tag: "Design", term: "Fail-Safe Defaults", prompt: "Fail open or fail closed?", def: "Deny access by default; on exception or crash, remain closed/denied rather than bypassing security checks.", example: "Expired JWT → HTTP 401, never guest admin." },
      { id: "csslp-f2", domain: 5, tag: "Coding", term: "Allowlist vs. Blocklist", prompt: "Which input validation strategy wins?", def: "Allowlisting accepts only known-good formats/chars. Blocklisting constantly misses clever encoding bypasses.", example: "Regex allowlist for ISO country codes." },
      { id: "csslp-f3", domain: 6, tag: "Testing", term: "SAST vs. DAST", prompt: "White-box static vs. black-box dynamic?", def: "SAST inspects source/bytecode at rest. DAST probes a live running application externally.", example: "Use both inside CI/CD pipelines." },
      { id: "csslp-f4", domain: 8, tag: "Supply Chain", term: "SBOM", prompt: "Why generate an SBOM per build?", def: "Lists every direct and transitive package/version (CycloneDX/SPDX) for rapid CVE impact checks.", example: "Find vulnerable logging libs across 200 repos instantly." },
      { id: "csslp-f5", domain: 5, tag: "Web", term: "SSRF", prompt: "What makes SSRF dangerous in the cloud?", def: "Attackers coerce the server to hit internal APIs or cloud metadata endpoints to steal role credentials.", example: "Mitigate with IMDSv2 + egress allowlists." },
      { id: "csslp-f6", domain: 4, tag: "Design", term: "Defense in Depth", prompt: "Why layer multiple controls?", def: "So a single bug or bypass never exposes the crown jewels — WAF + AuthZ + DB least privilege + monitoring.", example: "Even if SQLi slips through, DB read-only limits impact." }
    ],
    cheatSheets: [
      { title: "AppSec Scanner Matrix", kicker: "DOMAIN 6 · TESTING", headers: ["Tool", "What It Sees"], rows: [["SAST", "Source code / PR flaws (white-box)"], ["DAST", "Running HTTP/API flaws (black-box)"], ["IAST", "Live runtime + code context"], ["SCA", "Open-source library CVEs & licenses"], ["Fuzzing", "Malformed inputs & crash bugs"]] },
      { title: "Top Coding Defenses", kicker: "DOMAIN 5 · CODING", headers: ["Flaw", "Primary Fix"], rows: [["SQL Injection", "Parameterized queries / ORM bindings"], ["XSS", "Contextual output encoding + CSP"], ["CSRF", "Anti-CSRF token + SameSite cookies"], ["SSRF", "Egress allowlist + IMDSv2"]] }
    ]
  },

  issap: {
    id: "issap",
    code: "ISSAP",
    name: "Information Systems Security Architecture Professional",
    shortName: "ISSAP",
    tier: "CISSP Concentration",
    format: "Linear · 3h",
    items: "125 Qs",
    pass: "700 / 1000",
    outlineNote: "Updated 4-domain architecture concentration outline effective August 1, 2025.",
    url: "https://www.isc2.org/certifications/issap",
    lead: "Enterprise security architecture — GRC alignment, threat & architecture modeling, resilient infrastructure/system design, and federated IAM architecture.",
    strategy: [
      "Think like a Principal Security Architect translating business risk into reusable reference architectures.",
      "Domain 3 (Infrastructure & System Security Architecture) carries 32% — go deep on Zero Trust, cloud/hybrid patterns, crypto & hardware roots of trust.",
      "Connect TOGAF/SABSA layers to concrete control patterns and measurable architecture trade-offs."
    ],
    domains: [
      { id: 1, code: "D1", title: "Governance, Risk, and Compliance (GRC)", short: "GRC", weight: 21, colorHex: "#fdd663", badgeClass: "badge-grc", summary: "Aligning architecture standards, risk tolerance, legal/regulatory constraints, and architecture review boards (ARBs).", concepts: [{ id: "issap-d1-c1", title: "Architecture Review Boards & Guardrails", tag: "Core", summary: "Architecture succeeds when secure patterns become the easiest paved road for engineering teams.", bullets: ["Document architectural risk decisions (ADRs), exceptions with expiration dates, and measurable control objectives."], example: "Standardizing golden VPC/IAM Terraform modules satisfies auditors automatically before review." }] },
      { id: 2, code: "D2", title: "Security Architecture Modeling", short: "Arch Modeling", weight: 22, colorHex: "#c58af9", badgeClass: "badge-ai", summary: "SABSA, TOGAF, Zachman, Zero Trust modeling, threat modeling at enterprise scale, and trust boundary diagrams.", concepts: [{ id: "issap-d2-c1", title: "SABSA Contextual-to-Component Traceability", tag: "High-Yield", summary: "SABSA links executive business attributes directly down to physical components.", bullets: ["6 layers: Contextual → Conceptual → Logical → Physical → Component → Operational."], example: "Trace 'regulatory privacy mandate' down through encryption standards to specific HSM hardware." }] },
      { id: 3, code: "D3", title: "Infrastructure & System Security Architecture", short: "Infra Arch", weight: 32, colorHex: "#81c995", badgeClass: "badge-code", summary: "Heaviest domain! Hybrid/cloud network zoning, HSM/TPM roots of trust, OT/ICS isolation, resilience, and crypto architecture.", concepts: [{ id: "issap-d3-c1", title: "Hardware Roots of Trust & Blast Radius", tag: "Must Know", summary: "Build resilient architectures assuming individual zones WILL be breached.", bullets: ["TPM / Secure Boot / HSM anchor cryptographic trust below the OS.", "Cell-based architectures limit regional/tenant failures to small independent cells.", "OT/ICS: Purdue model zoning separates IT corporate networks from safety-critical PLC controllers."], example: "Placing an industrial DMZ between corporate ERP and plant SCADA blocks ransomware from stopping production." }] },
      { id: 4, code: "D4", title: "IAM Architecture", short: "IAM Arch", weight: 25, colorHex: "#8ab4f8", badgeClass: "badge-cloud", summary: "Enterprise identity federation, Zero Trust PDP/PEP design, workload/machine identity, PAM architecture, and directory topologies.", concepts: [{ id: "issap-d4-c1", title: "Non-Human & Federated Identity Design", tag: "High-Yield", summary: "Modern architectures authenticate workloads and AI agents using short-lived cryptographic identities — not static passwords.", bullets: ["SPIFFE/SPIRE or OIDC Workload Identity Federation replaces long-lived cloud keys.", "Decouple IdP (identity provider) from SP/RP (relying party) via SAML/OIDC with centralized conditional access."], example: "GitHub Actions uses OIDC tokens to assume scoped cloud roles for 15 minutes instead of storing permanent IAM keys." }] }
    ],
    questions: [
      { id: "issap-q1", domain: 2, tag: "SABSA", stem: "Which enterprise architecture framework is specifically built around security traceability from business attributes down to operational components?", options: ["SABSA", "RIPv2", "ICMP", "DHCP"], answer: 0, rationale: "SABSA traces security requirements top-down across six layers from business context to daily operations." },
      { id: "issap-q2", domain: 3, tag: "Resilience", stem: "Splitting a large multi-tenant cloud platform into isolated, identically stamped deployment units to cap outage/breach blast radius is called:", options: ["Flat networking", "Cell-based architecture", "Single point of failure", "Open relay"], answer: 1, rationale: "Cell-based architecture isolates failures and compromises so one affected cell never takes down every tenant." },
      { id: "issap-q3", domain: 4, tag: "Workload IAM", stem: "Which architecture eliminates static long-lived cloud API keys for CI/CD pipelines?", options: ["Hardcoding keys in repo secrets", "OIDC Workload Identity Federation issuing short-lived tokens", "Emailing root CSVs quarterly", "Sharing one service account globally"], answer: 1, rationale: "Federated short-lived tokens remove static secret sprawl and shrink compromise windows dramatically." },
      { id: "issap-q4", domain: 3, tag: "OT/ICS", stem: "Which reference model guides network segmentation between corporate IT systems and industrial PLC/SCADA environments?", options: ["Purdue Model", "Waterfall", "CAP Theorem", "Pareto Chart"], answer: 0, rationale: "The Purdue Model separates Levels 0–3 (OT/control) from Levels 4–5 (enterprise IT) using an industrial DMZ." },
      { id: "issap-q5", domain: 1, tag: "Governance", stem: "When an engineering team cannot immediately comply with a reference architecture standard, what should the ARB issue?", options: ["Informal Slack approval forever", "A documented, time-bound exception with compensating controls and risk-owner sign-off", "Immediate termination", "No record"], answer: 1, rationale: "Architecture governance requires traceable, expiring exceptions paired with compensating controls." }
    ],
    flashcards: [
      { id: "issap-f1", domain: 2, tag: "Framework", term: "SABSA Layers", prompt: "What links business goals to hardware?", def: "Contextual → Conceptual → Logical → Physical → Component → Operational.", example: "Ensures every control maps back to business value." },
      { id: "issap-f2", domain: 3, tag: "Design", term: "Cell-Based Architecture", prompt: "Why use cells?", def: "Contains blast radius of outages or breaches to a single independent subset of users/tenants.", example: "Used by hyperscale cloud platforms." },
      { id: "issap-f3", domain: 3, tag: "OT", term: "Purdue Model", prompt: "Key boundary in ICS security?", def: "Level 3.5 Industrial DMZ separating corporate IT (L4–5) from plant operations/PLCs (L0–3).", example: "Blocks ransomware spreading to factory floors." },
      { id: "issap-f4", domain: 4, tag: "IAM", term: "Workload Identity Fed.", prompt: "Replaces what anti-pattern?", def: "Eliminates static long-lived service account keys via short-lived OIDC/SPIFFE tokens.", example: "Zero secrets stored in CI pipelines." },
      { id: "issap-f5", domain: 3, tag: "Trust", term: "TPM / Hardware Root", prompt: "What does Secure Boot protect?", def: "Verifies cryptographic signatures of firmware and bootloader before the OS starts, blocking rootkits.", example: "Anchored in immutable silicon keys." }
    ],
    cheatSheets: [
      { title: "Architecture Frameworks", kicker: "DOMAIN 2 · MODELING", headers: ["Framework", "Strength"], rows: [["SABSA", "Security-first business-to-component traceability"], ["TOGAF", "Enterprise architecture method (ADM)"], ["Purdue", "IT vs. OT/ICS layered segmentation"], ["Zero Trust", "PDP + PEP continuous identity/device checks"]] }
    ]
  },

  issep: {
    id: "issep",
    code: "ISSEP",
    name: "Information Systems Security Engineering Professional",
    shortName: "ISSEP",
    tier: "CISSP Concentration",
    format: "Linear · 3h",
    items: "125 Qs",
    pass: "700 / 1000",
    outlineNote: "Updated 5-domain systems engineering concentration outline effective August 1, 2025.",
    url: "https://www.isc2.org/certifications/issep",
    lead: "Applying rigorous systems security engineering (SSE) practices across the full lifecycle — requirements, risk, design, V&V testing, operations, and disposal.",
    strategy: [
      "Think like a Systems Security Engineer (NIST SP 800-160 Vol. 1): treat security as an emergent system property, not a bolted-on product.",
      "Master Verification ('built the system right?') vs. Validation ('built the right system for the mission?').",
      "Trace every requirement through architecture, design, test cases, and operational disposal."
    ],
    domains: [
      { id: 1, code: "D1", title: "Systems Security Engineering Foundations", short: "SSE Foundations", weight: 24, colorHex: "#8ab4f8", badgeClass: "badge-cloud", summary: "NIST SP 800-160, stakeholder needs, system-of-systems boundaries, and lifecycle integration.", concepts: [{ id: "issep-d1-c1", title: "Emergent Security & Requirements Traceability", tag: "Core", summary: "Security emerges from how components interact together — secure parts can still create an insecure whole.", bullets: ["Bidirectional traceability links stakeholder protection needs → requirements → architecture → V&V evidence."], example: "Combining two individually secure APIs can still leak data if their token scopes overlap." }] },
      { id: 2, code: "D2", title: "Risk Management", short: "Risk Mgmt", weight: 20, colorHex: "#fdd663", badgeClass: "badge-grc", summary: "Engineering risk trades, loss-driven analysis, threat modeling, resilience requirements, and residual risk framing.", concepts: [{ id: "issep-d2-c1", title: "Loss-Driven Risk & Failure Modes", tag: "High-Yield", summary: "Engineer systems around unacceptable mission losses, not just generic vulnerability checklists.", bullets: ["Identify critical assets, unacceptable loss scenarios, and minimum survivability requirements early."], example: "An avionics controller prioritizes deterministic safe fallback over cosmetic logging." }] },
      { id: 3, code: "D3", title: "Security Planning and Engineering", short: "Plan & Eng", weight: 22, colorHex: "#c58af9", badgeClass: "badge-ai", summary: "Trade studies, security design specifications, crypto/interface engineering, and resilient integration.", concepts: [{ id: "issep-d3-c1", title: "Engineering Trade Studies", tag: "Core", summary: "Balance security strength, latency, usability, cost, and maintainability objectively.", bullets: ["Score candidate designs against weighted mission criteria and document why rejected options lost."], example: "Choosing hardware mTLS over software polling to meet sub-10ms latency and mutual auth." }] },
      { id: 4, code: "D4", title: "Implementation, Verification & Validation", short: "Impl & V&V", weight: 20, colorHex: "#81c995", badgeClass: "badge-code", summary: "Secure integration, unit/system/acceptance testing, Verification vs. Validation, and assurance evidence packages.", concepts: [{ id: "issep-d4-c1", title: "Verification vs. Validation (V&V)", tag: "Must Know", summary: "Exam favorite: never swap Verification and Validation.", bullets: ["Verification: Did we build the system RIGHT (meets written technical specs)?", "Validation: Did we build the RIGHT system (solves the real-world mission/stakeholder need)?"], example: "Checking AES-256 config passes Verification; proving real users can't bypass workflow fraud passes Validation." }] },
      { id: 5, code: "D5", title: "Secure Operations, Change & Disposal", short: "Ops & Disposal", weight: 14, colorHex: "#f28b82", badgeClass: "badge-app", summary: "Baseline maintenance, configuration management, transition to operations, and secure end-of-life disposal.", concepts: [{ id: "issep-d5-c1", title: "Transition & Sanitization Engineering", tag: "Core", summary: "Security engineering doesn't end at launch — plan safe decommissioning on day one.", bullets: ["Revoke certs/keys, archive legally required logs, sanitize media (NIST 800-88), and verify zero residual links."], example: "Retiring a satellite ground terminal includes cryptographic key zeroization and physical board destruction." }] }
    ],
    questions: [
      { id: "issep-q1", domain: 4, tag: "V&V", stem: "Confirming that a built system actually fulfills the stakeholder's real-world operational mission (not merely matching spec documents) is:", options: ["Verification", "Validation", "Obfuscation", "Provisioning"], answer: 1, rationale: "Validation asks 'did we build the RIGHT system?'; Verification asks 'did we build the system RIGHT against specs?'" },
      { id: "issep-q2", domain: 1, tag: "SSE", stem: "Which NIST publication is the cornerstone reference for Systems Security Engineering (SSE) lifecycle processes?", options: ["NIST SP 800-160 Vol. 1", "RFC 1918", "IEEE 802.3", "HTTP/3 RFC"], answer: 0, rationale: "NIST SP 800-160 Vol. 1 defines engineering trustworthy secure systems throughout the lifecycle." },
      { id: "issep-q3", domain: 3, tag: "Trade Study", stem: "An engineering team scores three authentication architectures against weighted criteria for latency, cost, and phishing resistance. What is this called?", options: ["Trade Study", "Degaussing", "Port Forwarding", "Whaling"], answer: 0, rationale: "Trade studies objectively compare competing engineering options to justify design decisions." },
      { id: "issep-q4", domain: 5, tag: "Disposal", stem: "Which task belongs in the final Disposal phase of a system's lifecycle?", options: ["Drafting initial user stories", "Zeroizing keys, revoking certs, sanitizing media, and verifying cut-off interconnections", "Buying dev laptops", "Skipping archive retention"], answer: 1, rationale: "Safe disposal eliminates residual data, active credentials, and orphaned network links." },
      { id: "issep-q5", domain: 2, tag: "Risk", stem: "Why is Bidirectional Requirements Traceability vital in systems security engineering?", options: ["It prevents using encryption", "It proves every stakeholder protection need maps to a built control and test result — and spots unrequired gold-plating", "It replaces backups", "It eliminates testing"], answer: 1, rationale: "Traceability catches both unaddressed risks and untested requirements before go-live." }
    ],
    flashcards: [
      { id: "issep-f1", domain: 4, tag: "V&V", term: "Verification vs. Validation", prompt: "One-line memory hook?", def: "Verification = built the system RIGHT (specs). Validation = built the RIGHT system (real mission need).", example: "Specs check vs. live operational proof." },
      { id: "issep-f2", domain: 1, tag: "Ref", term: "NIST SP 800-160", prompt: "Core focus?", def: "Integrating Systems Security Engineering into every technical & management lifecycle process.", example: "Treats security as an emergent system property." },
      { id: "issep-f3", domain: 3, tag: "Design", term: "Trade Study", prompt: "Purpose during engineering?", def: "Structured weighted comparison of design alternatives across security, cost, performance, and reliability.", example: "Documents objective engineering decisions." },
      { id: "issep-f4", domain: 5, tag: "EOL", term: "Key Zeroization", prompt: "Used during disposal for?", def: "Overwriting/destroying cryptographic keys stored inside HSMs or security modules before retirement.", example: "Prevents post-disposal decryption." }
    ],
    cheatSheets: [
      { title: "SSE V&V & Lifecycle Anchors", kicker: "DOMAINS 1–5", headers: ["Concept", "Core Question"], rows: [["Verification", "Did we build the system right (specs)?"], ["Validation", "Did we build the right system (mission)?"], ["Traceability", "Does every risk link to control + test?"], ["Disposal", "Are keys, certs, links & media sanitized?"]] }
    ]
  },

  issmp: {
    id: "issmp",
    code: "ISSMP",
    name: "Information Systems Security Management Professional",
    shortName: "ISSMP",
    tier: "CISSP Concentration",
    format: "Linear · 3h",
    items: "125 Qs",
    pass: "700 / 1000",
    outlineNote: "Updated 6-domain executive leadership concentration outline effective August 1, 2025.",
    url: "https://www.isc2.org/certifications/issmp",
    lead: "CISO-level enterprise security leadership — program strategy, budgeting, metrics (KPIs/KRIs), lifecycle governance, SecOps oversight, contingency, and legal compliance.",
    strategy: [
      "Think like a CISO reporting to the Board and CEO — translate technical risk into revenue, mission, SLA, and regulatory language.",
      "Master business metrics: KPIs (performance vs. target), KRIs (leading risk indicators), ROI/ROSI, TCO, CAPEX vs. OPEX.",
      "Focus on program sustainability: staffing, culture, cross-functional influence, vendor governance, and crisis communications."
    ],
    domains: [
      { id: 1, code: "D1", title: "Leadership and Organizational Management", short: "Leadership", weight: 21, colorHex: "#8ab4f8", badgeClass: "badge-cloud", summary: "Executive alignment, board reporting, budgeting (CAPEX/OPEX), KPIs/KRIs, culture, and workforce planning.", concepts: [{ id: "issmp-d1-c1", title: "KPIs, KRIs & Board Communication", tag: "Must Know", summary: "Boards want risk trends and business impact — not raw firewall drop counts.", bullets: ["KPI (Key Performance Indicator): Measures execution efficiency (e.g., % endpoints patched in 14 days).", "KRI (Key Risk Indicator): Warns of rising exposure BEFORE a breach (e.g., # critical internet-facing CVEs > 30 days)."], example: "Presenting 'mean time to revoke leaver access: 12 min' resonates far better than '400k SIEM events/sec'." }] },
      { id: 2, code: "D2", title: "Systems Lifecycle Management", short: "Lifecycle Mgmt", weight: 15, colorHex: "#81c995", badgeClass: "badge-code", summary: "Embedding governance into project portfolios, acquisition/vendor RFPs, M&A due diligence, and program charters.", concepts: [{ id: "issmp-d2-c1", title: "M&A & Acquisition Security Governance", tag: "Core", summary: "Hidden technical debt and undisclosed breaches transfer instantly during acquisitions.", bullets: ["Run pre-close due diligence, isolate acquired networks initially, and integrate onto unified IAM/monitoring on a 90-day plan."], example: "Holding an acquired subsidiary behind a strict VPN bridge until EDR and SSO reach 100%." }] },
      { id: 3, code: "D3", title: "Risk Management", short: "Risk Mgmt", weight: 20, colorHex: "#fdd663", badgeClass: "badge-grc", summary: "Enterprise risk registers, risk appetite/tolerance, supply chain governance, ROSI/CBA, and executive reporting.", concepts: [{ id: "issmp-d3-c1", title: "Risk Appetite vs. Risk Tolerance", tag: "High-Yield", summary: "Appetite is strategic willingness to accept risk; Tolerance is the acceptable variance around it.", bullets: ["ROSI = ((ALE_before − ALE_after) − Cost) / Cost."], example: "Board sets appetite for zero unencrypted PII; tolerance allows a 24-hour remediation window for non-prod test findings." }] },
      { id: 4, code: "D4", title: "Security Operations", short: "SecOps Mgmt", weight: 18, colorHex: "#f28b82", badgeClass: "badge-app", summary: "SOC operating models (in-house vs. MSSP vs. hybrid), threat intel programs, SLA management, and metrics.", concepts: [{ id: "issmp-d4-c1", title: "In-House vs. MSSP / Hybrid SOC", tag: "Core", summary: "Outsource monitoring labor if needed — NEVER outsource breach accountability or context knowledge.", bullets: ["Define clear RACI matrices, escalation SLAs, data residency, and quarterly tabletop drills with any MSSP."], example: "Hybrid SOC keeps Tier-1 24/7 triage with an MSSP while internal responders own crown-jewel containment." }] },
      { id: 5, code: "D5", title: "Contingency Management", short: "Contingency", weight: 12, colorHex: "#c58af9", badgeClass: "badge-ai", summary: "Enterprise crisis leadership, BCP/DR executive sponsorship, regulatory notification clocks, and media/PR comms.", concepts: [{ id: "issmp-d5-c1", title: "Crisis Communications & Legal Counsel", tag: "High-Yield", summary: "During a breach, coordinate Legal, PR, Execs, and IR through ONE controlled comms plan.", bullets: ["Keep external statements factual, vetted by Legal, and timed to statutory windows (e.g., 72h GDPR notice)."], example: "Establishing a single spokesperson prevents conflicting emails that damage customer trust and legal privilege." }] },
      { id: 6, code: "D6", title: "Law, Ethics & Security Compliance", short: "Law & Ethics", weight: 14, colorHex: "#f9ab00", badgeClass: "badge-grc", summary: "Global privacy regulations, contracts, audit readiness, IP protection, ethics enforcement, and regulator liaison.", concepts: [{ id: "issmp-d6-c1", title: "Regulatory Mapping & Unified Compliance", tag: "Core", summary: "Map controls once across overlapping frameworks (ISO 27001, SOC 2, GDPR, PCI) to cut audit fatigue.", bullets: ["Common Control Frameworks let one verified evidence set satisfy multiple auditors simultaneously."], example: "One automated quarterly access review produces evidence for SOC 2, ISO 27001, and PCI DSS." }] }
    ],
    questions: [
      { id: "issmp-q1", domain: 1, tag: "Metrics", stem: "Which metric BEST serves as a Key Risk Indicator (KRI) alerting executives to rising exposure before a breach?", options: ["Number of slides in last quarter's deck", "Number of critical internet-facing vulnerabilities unpatched past 30 days", "Total square footage of the office", "Color of the firewall chassis"], answer: 1, rationale: "KRIs are forward-looking warnings of growing risk; KPIs track program execution efficiency." },
      { id: "issmp-q2", domain: 3, tag: "Governance", stem: "A board defines the overall amount of risk the company is willing to pursue to hit strategic goals. What is this called?", options: ["Risk Appetite", "Single Loss Expectancy", "Zero Trust", "Mean Time to Repair"], answer: 0, rationale: "Risk appetite sets high-level strategic willingness; risk tolerance defines allowable deviation boundaries." },
      { id: "issmp-q3", domain: 5, tag: "Crisis", stem: "During a confirmed ransomware breach affecting customer PII, who should approve external customer and media notifications?", options: ["Individual Tier-1 analysts", "Executive crisis team in coordination with Legal Counsel and PR", "Unverified social media accounts", "Third-party contractors alone"], answer: 1, rationale: "Coordinating through Legal, PR, and leadership protects accuracy, regulatory timelines, and legal privilege." },
      { id: "issmp-q4", domain: 4, tag: "MSSP", stem: "When outsourcing 24/7 SOC alert triage to an MSSP, what can the company NEVER outsource?", options: ["Night-shift alert watching", "Ultimate accountability for security outcomes and business risk", "Log ingestion tools", "Ticket routing"], answer: 1, rationale: "You can outsource operations and tools, never executive accountability for risk and customer data." },
      { id: "issmp-q5", domain: 6, tag: "Compliance", stem: "What is the main advantage of adopting a Unified / Common Control Framework across ISO 27001, SOC 2, and PCI DSS?", options: ["Eliminating all security controls", "Collecting one evidence set to satisfy multiple overlapping audits and reduce fatigue", "Avoiding encryption", "Replacing executive oversight"], answer: 1, rationale: "Control mapping deduplicates engineering audit work across overlapping standards." }
    ],
    flashcards: [
      { id: "issmp-f1", domain: 1, tag: "Metrics", term: "KPI vs. KRI", prompt: "Performance vs. rising risk?", def: "KPI measures goal achievement (% patched in SLA). KRI signals increasing risk exposure before loss occurs.", example: "Report both together to the board." },
      { id: "issmp-f2", domain: 3, tag: "Risk", term: "Appetite vs. Tolerance", prompt: "Strategic level vs. variance band?", def: "Appetite = macro risk willingness. Tolerance = acceptable operational deviation before escalating.", example: "Zero PII leaks (appetite); 24h fix SLA (tolerance)." },
      { id: "issmp-f3", domain: 3, tag: "Finance", term: "ROSI Formula", prompt: "Return on Security Investment?", def: "ROSI = ((ALE_before − ALE_after) − Safeguard Cost) ÷ Safeguard Cost.", example: "Justifies security budget requests to CFOs." },
      { id: "issmp-f4", domain: 5, tag: "Crisis", term: "Single Spokesperson Rule", prompt: "Why route all external breach updates through one channel?", def: "Ensures consistent factual messaging, regulatory compliance, and attorney-client privilege.", example: "Prevents accidental admissions on social media." },
      { id: "issmp-f5", domain: 6, tag: "Audit", term: "Common Control Framework", prompt: "Solves what pain point?", def: "Maps overlapping controls once ('test once, comply many') across SOC 2, ISO 27001, GDPR, and PCI.", example: "Cuts duplicate evidence requests for engineering." }
    ],
    cheatSheets: [
      { title: "Executive Metrics & Finance", kicker: "DOMAINS 1 & 3", headers: ["Term", "Board Meaning"], rows: [["KPI", "How well controls execute vs. target"], ["KRI", "Early warning of rising risk exposure"], ["ROSI", "((ALE₁ − ALE₂) − Cost) ÷ Cost"], ["CAPEX / OPEX", "Upfront asset / recurring SaaS & ops cost"]] }
    ]
  }
};

/* ==========================================================================
   Expanded Depth Pack — Brings all 8 non-CC certifications to full study
   depth (>=2 concepts/domain, 12-16 Qs, 12-14 flashcards, 3 cheat sheets).
   100% original content aligned to official public ISC2 exam outlines.
   ========================================================================== */
(function () {
  "use strict";
  const X = window.ISC2_CERTS_EXTRA;
  if (!X) return;

  function addConcepts(certId, map) {
    const c = X[certId];
    if (!c) return;
    for (const [domId, list] of Object.entries(map)) {
      const dom = c.domains.find((d) => d.id === Number(domId));
      if (dom) dom.concepts.push(...list);
    }
  }

  // -------------------- SSCP --------------------
  addConcepts("sscp", {
    1: [{
      id: "sscp-d1-c2", title: "Asset Lifecycle & Control Verification", tag: "Operations",
      summary: "Operational security starts with knowing what hardware, software, and cloud accounts actually exist.",
      bullets: [
        "CMDB / Asset Inventory: Track owner, sensitivity, OS patch state, and retirement date.",
        "Control Monitoring: Automate compliance checks (MDM encryption, EDR agent health) instead of annual spreadsheets.",
        "Separation of Duties in Ops: Developers commit PRs; CI gates scan; ops approves production rollout."
      ],
      example: "Flagging unmanaged laptops automatically prevents them from pulling SSO tokens or VPN leases.",
      trap: "You cannot patch, monitor, or secure an asset that is missing from your inventory."
    }],
    2: [{
      id: "sscp-d2-c2", title: "Account Lifecycle & Privileged Access Hygiene", tag: "Must Know",
      summary: "Orphaned accounts and standing admin privileges remain top operational breach enablers.",
      bullets: [
        "Joiner-Mover-Leaver (JML): Tie SSO provisioning and deprovisioning directly to HR authoritative records.",
        "JIT / PAM: Grant time-bound elevated access with session logging instead of permanent Domain Admin.",
        "Access Recertification: Quarterly manager sign-offs catch privilege creep before audits."
      ],
      example: "Switching break-glass cloud admin accounts to hardware FIDO2 keys + 1-hour JIT elevation cuts blast radius sharply.",
      ai: "Apply the same JML rotation and scoped tokens to CI bots, service accounts, and autonomous AI agents."
    }],
    3: [{
      id: "sscp-d3-c2", title: "Log Normalization, Baselines & Alert Tuning", tag: "High-Yield",
      summary: "Noisy alerts create analyst fatigue; tuned baselines surface real intrusions quickly.",
      bullets: [
        "Clock Sync (NTP): All hosts must log in UTC so SIEM timelines correlate accurately across regions.",
        "Alert Fatigue Fix: Suppress verified benign noise, aggregate repeated events, and route by asset criticality.",
        "Threat Hunting: Proactively search logs for living-off-the-land binaries (PowerShell, certutil) that evade static signatures."
      ],
      example: "Tuning a SIEM rule to trigger on 'successful login from new country + impossible travel + disabled MFA' cuts false positives by 90%."
    }],
    4: [{
      id: "sscp-d4-c2", title: "Backup Verification & Tabletop Readiness", tag: "Core",
      summary: "Incident recovery succeeds or fails on tested playbooks and immutable off-site backups.",
      bullets: [
        "3-2-1-1-0 Rule: 3 copies, 2 media, 1 off-site, 1 immutable/air-gapped, 0 unverified restore errors.",
        "Tabletop Exercises: Walk ops, legal, and leadership through ransomware/phishing scenarios before crisis strikes.",
        "Containment First: Isolate network interfaces and revoke tokens while preserving volatile memory."
      ],
      example: "Running a quarterly blind DB restore onto an isolated VPC confirms backup encryption keys and RTO targets actually work."
    }],
    5: [{
      id: "sscp-d5-c2", title: "Key Management, Salting & Secure Protocols", tag: "High-Yield",
      summary: "Strong algorithms still fail when keys are hardcoded, reused, or passwords lack per-user salts.",
      bullets: [
        "Password Hashing: Use memory-hard salted KDFs (Argon2id, bcrypt, scrypt) — never fast bare SHA-256 or MD5.",
        "Salt vs. Pepper: Salt is unique per user (stops rainbow tables); pepper is a secret stored separately from the DB.",
        "Key Rotation & HSMs: Automate periodic rotation and keep root/CA private keys inside FIPS-validated HSMs."
      ],
      example: "Migrating legacy SHA-1 password hashes to Argon2id with unique 16-byte salts neutralizes precomputed cracking tables."
    }],
    6: [{
      id: "sscp-d6-c2", title: "DNSSEC, Proxy Filtering & DDoS Resilience", tag: "Core",
      summary: "DNS and perimeter hygiene stop phishing callbacks, cache poisoning, and volumetric outages.",
      bullets: [
        "DNSSEC: Digitally signs DNS records to prevent cache poisoning and spoofing (integrity, NOT confidentiality).",
        "DoH / DoT: Encrypts DNS queries in transit to prevent eavesdropping and ISP tampering.",
        "DDoS Defense: Anycast CDN scrubbing, rate limiting, SYN cookies, and upstream ISP blackholing."
      ],
      example: "Enabling DNSSEC stops forged A-records while TLS/HTTPS protects the subsequent payload.",
      trap: "DNSSEC does NOT encrypt DNS queries — use DoT (TCP 853) or DoH (TCP 443) for privacy."
    }],
    7: [{
      id: "sscp-d7-c2", title: "Malware Containment, Sandboxing & Patch SLAs", tag: "High-Yield",
      summary: "Layer behavioral endpoint controls, isolated detonation sandboxes, and SLA-backed patching.",
      bullets: [
        "Detonation Sandbox: Open suspicious attachments in isolated disposable VMs to observe syscalls and C2 beacons safely.",
        "Patch Prioritization: Expedite internet-facing, actively exploited flaws (e.g., KEV catalog) over low-exposure internal bugs.",
        "CIS Benchmarks: Remove default creds, disable SMBv1/Telnet, enforce host firewall and disk encryption."
      ],
      example: "Enforcing a 48-hour SLA for critical exposed CVEs and 14 days for high internal findings keeps exposure measurable.",
      ai: "Monitor local AI coding assistants and MCP servers with the same allowlist and secret-access guardrails as standard developer tools."
    }]
  });
  X.sscp.questions.push(
    { id: "sscp-q8", domain: 5, tag: "Hashing", stem: "Why should applications store user passwords using Argon2id or bcrypt with a unique random salt rather than bare SHA-256?", options: ["SHA-256 is an asymmetric cipher", "Salted slow KDFs resist rainbow tables and high-speed GPU brute-force attacks", "Argon2id makes passwords readable by admins", "Bare SHA-256 requires a VPN"], answer: 1, rationale: "Fast hashes like SHA-256 can be guessed billions of times per second on GPUs; unique salts + memory-hard KDFs slow cracking drastically." },
    { id: "sscp-q9", domain: 6, tag: "DNSSEC", stem: "What security property does DNSSEC provide for DNS responses?", options: ["Confidentiality via AES encryption", "Data origin authentication and integrity via digital signatures", "Automatic DDoS absorption", "Wi-Fi client roaming"], answer: 1, rationale: "DNSSEC signs DNS records to stop spoofing/cache poisoning, but does NOT encrypt query payloads (use DoH/DoT for privacy)." },
    { id: "sscp-q10", domain: 4, tag: "DR Sites", stem: "A payroll platform requires failover in under 15 minutes with live replicated data. Which DR site type matches this RTO?", options: ["Cold site", "Warm site", "Hot site (or active-active cloud failover)", "Paper binder archive"], answer: 2, rationale: "Hot sites stay powered with live synchronized data and compute, delivering the lowest RTO at the highest cost." },
    { id: "sscp-q11", domain: 2, tag: "OAuth", stem: "Which protocol specifically adds a standardized user authentication layer (ID token) on top of OAuth 2.0?", options: ["SNMPv3", "OpenID Connect (OIDC)", "ICMP", "FTP"], answer: 1, rationale: "OAuth 2.0 handles delegated authorization; OIDC adds verified user identity via signed JWT ID tokens." },
    { id: "sscp-q12", domain: 3, tag: "SIEM", stem: "Why must all servers, firewalls, and endpoints synchronize clocks with NTP using UTC?", options: ["To compress syslog files", "To correlate multi-system attack timelines accurately during detection and forensics", "To disable TLS handshakes", "To increase Wi-Fi range"], answer: 1, rationale: "Even a 5-minute clock drift breaks cross-host correlation rules and weakens forensic timeline admissibility." },
    { id: "sscp-q13", domain: 1, tag: "Sanitization", stem: "Before recycling a retired laptop with an encrypted NVMe SSD, which NIST sanitization action ensures prior data cannot be recovered?", options: ["Moving files to Trash", "Crypto-erase (destroying keys) or physical destruction", "Quick-formatting the partition table", "Renaming the volume"], answer: 1, rationale: "Quick formats only remove pointers; crypto-erasure or physical destruction handles SSD wear-leveling safely." },
    { id: "sscp-q14", domain: 7, tag: "Containers", stem: "Why is running application containers as the `root` user considered risky?", options: ["Containers share the host Linux kernel, increasing host compromise impact on breakout", "Root slows down JSON parsing", "Root disables HTTPS automatically", "Root breaks DNS resolution"], answer: 0, rationale: "Non-root containers plus minimal distroless images reduce blast radius if a container escape occurs." }
  );
  X.sscp.flashcards.push(
    { id: "sscp-f8", domain: 5, tag: "Crypto", term: "Salt vs. Pepper", prompt: "Where is each stored?", def: "Salt = unique random value per user stored alongside hash. Pepper = secret key stored separately (HSM/vault).", example: "Stops both rainbow tables and raw DB dumps." },
    { id: "sscp-f9", domain: 5, tag: "Crypto", term: "Perfect Forward Secrecy", prompt: "What does PFS protect?", def: "Uses ephemeral session keys per connection so compromising a server's long-term private key won't decrypt old captures.", example: "ECDHE cipher suites in TLS 1.3." },
    { id: "sscp-f10", domain: 6, tag: "DNS", term: "DNSSEC vs. DoH/DoT", prompt: "Integrity vs. confidentiality?", def: "DNSSEC cryptographically signs DNS records (integrity). DoH/DoT encrypts DNS traffic in transit (privacy).", example: "Pair both for hardened DNS." },
    { id: "sscp-f11", domain: 2, tag: "IAM", term: "Kerberos TGT", prompt: "Role of Ticket-Granting Ticket?", def: "Issued by the AS after initial login so users request service tickets from TGS without re-sending passwords.", example: "Requires tight NTP time sync." },
    { id: "sscp-f12", domain: 3, tag: "Ops", term: "Auth vs. Unauth Scan", prompt: "Which spots missing local patches?", def: "Authenticated scans log in to read installed packages/configs directly — far fewer false negatives.", example: "Best practice for internal vuln programs." },
    { id: "sscp-f13", domain: 4, tag: "Forensics", term: "Chain of Custody", prompt: "Why log every handoff?", def: "Proves evidence wasn't altered or substituted between capture and court/HR review (with SHA-256 hashes).", example: "Signed custody sheet + write-blocker." }
  );
  X.sscp.cheatSheets.push({
    title: "PKI, DNS & Endpoint Quick Ref", kicker: "DOMAINS 5–7", headers: ["Control", "Operational Purpose"],
    rows: [["CRL / OCSP", "Revocation list / real-time status check"], ["DNSSEC", "Signed DNS records (integrity only)"], ["DoH / DoT", "Encrypted DNS queries (443 / 853)"], ["Allowlisting", "Permit only signed/approved binaries"], ["Argon2id", "Salted memory-hard password hashing"]]
  });

  // -------------------- CISSP --------------------
  addConcepts("cissp", {
    1: [{
      id: "cissp-d1-c2", title: "Global Legal Systems, Privacy & Ethics", tag: "Executive",
      summary: "CISSP leaders navigate criminal, civil, regulatory, and international privacy liabilities proactively.",
      bullets: [
        "Criminal (beyond reasonable doubt, jail/fines) vs. Civil/Tort (preponderance of evidence, damages) vs. Administrative/Regulatory.",
        "IP Protections: Patent (inventions, public disclosure), Trade Secret (non-public formula/code), Copyright (expression), Trademark (brand).",
        "Prudent Person Rule: Leaders must exercise the care an ordinary reasonable professional would under similar facts."
      ],
      example: "Source code is typically protected by Copyright and Trade Secret (kept confidential rather than published in a Patent).",
      trap: "Remember: 'Reasonable person / due care' is judged against industry peers — documented baselines prove defensibility."
    }],
    2: [{
      id: "cissp-d2-c2", title: "Privacy Roles, Retention & Data Remanence", tag: "Core",
      summary: "Over-retaining data multiplies breach liability and e-discovery cost without adding business value.",
      bullets: [
        "GDPR Roles: Data Subject (individual), Controller (decides why/how), Processor (executes on behalf), DPO (oversight).",
        "Data Remanence: Residual magnetic/flash traces left after simple deletion — beat with Crypto-Erase or physical shredding.",
        "Baseline Tailoring vs. Scoping: Scoping drops irrelevant controls; Tailoring customizes parameters to fit your risk."
      ],
      example: "Purging expired marketing leads after 24 months satisfies GDPR storage limitation and lowers breach blast radius."
    }],
    3: [{
      id: "cissp-d3-c2", title: "Physical Security, Crime Prevention & Fire Suppression", tag: "High-Yield",
      summary: "Always protect human life before racks, servers, or tapes — fire safety beats hardware uptime.",
      bullets: [
        "CPTED: Crime Prevention Through Environmental Design (lighting, landscaping, natural surveillance, clear sightlines).",
        "Fire Classes: A (paper/wood), B (flammable liquids), C (live electrical), D (metals), K (kitchen oils).",
        "Water Systems: Pre-action (best balance for data centers — waits for smoke + heat before flooding pipes) vs. Clean Agent (FM-200/Novec, safe for electronics)."
      ],
      example: "Never trigger CO2 flooding inside an occupied server room — asphyxiation risk violates human-safety-first priority."
    }],
    4: [{
      id: "cissp-d4-c2", title: "Software-Defined Networking, CDN & Wireless", tag: "Core",
      summary: "Modern enterprise transport separates control planes from data planes and secures edge workloads globally.",
      bullets: [
        "SDN: Decouples centralized Control Plane (routing logic) from Data Plane (packet forwarding).",
        "Micro-segmentation: Enforces workload-level policies so lateral movement stops even inside trusted subnets.",
        "SASE: Converges SD-WAN + Zero Trust Network Access (ZTNA) + SWG + CASB at the cloud edge."
      ],
      example: "Replacing legacy split-tunnel VPNs with identity-aware ZTNA grants per-app access without exposing the whole corporate LAN."
    }],
    5: [{
      id: "cissp-d5-c2", title: "IAM Federation, Provisioning & Attack Defenses", tag: "High-Yield",
      summary: "Federated trust multiplies productivity — and turns IdP compromise into an enterprise-wide blast radius.",
      bullets: [
        "Session Hardening: Secure + HttpOnly + SameSite cookies, short token lifetimes, rotate refresh tokens.",
        "Just-in-Time / Standing-Zero Privilege: Remove permanent global admin roles; monitor break-glass logins continuously.",
        "SCIM automates lifecycle provisioning/deprovisioning across SaaS tools in real time."
      ],
      example: "Requiring phishing-resistant FIDO2/WebAuthn passkeys for all privileged admins stops AiTM credential-relay phishing."
    }],
    6: [{
      id: "cissp-d6-c2", title: "Penetration Testing Rules & Log Reviews", tag: "Core",
      summary: "Unauthorized testing breaks laws — always lock scope, liability, and emergency contacts in writing first.",
      bullets: [
        "Rules of Engagement (RoE): Exact IPs/domains in scope, testing windows, forbidden techniques (DoS), stop-work escalation.",
        "Black-box (zero knowledge), Gray-box (partial creds/docs — best ROI), White-box (full source & architecture).",
        "Synthetic Monitoring & Canary Checks validate availability and detection pipelines continuously."
      ],
      example: "Gray-box API testing gives defenders maximum depth per hour by simulating a compromised standard user account."
    }],
    7: [{
      id: "cissp-d7-c2", title: "e-Discovery (EDRM), Evidence & Incident Containment", tag: "Core",
      summary: "Legal admissibility relies on authentic, untampered, continuously documented evidence.",
      bullets: [
        "Hearsay Exceptions / Best Evidence Rule: Prefer original/verified forensic duplicates over recreated summaries.",
        "Evidence Types: Real (physical disk), Documentary (logs/contracts), Testimonial (witness statement).",
        "Threat Intelligence Sharing: Participate in ISACs using standardized STIX/TAXII formats with legal review."
      ],
      example: "Issuing an automated Legal Hold pauses 90-day email auto-purge immediately when a subpoena lands."
    }],
    8: [{
      id: "cissp-d8-c2", title: "Database Security, AI Assurance & Acquired Software", tag: "High-Yield",
      summary: "Evaluate third-party/COTS and AI-generated code with the same rigor as first-party builds.",
      bullets: [
        "Aggregation vs. Inference: Aggregation combines many harmless records into sensitive totals; Inference deduces secret facts indirectly.",
        "Acquired/COTS Software: Require pen-test summaries, SBOMs, patch SLAs, and right-to-audit before buying.",
        "AI/LLM Risks: Prompt injection, sensitive data leakage, hallucinated packages (slopsquatting), and training-data poisoning."
      ],
      example: "Locking down database views and applying k-anonymity stops analysts from inferring an individual employee's salary."
    }]
  });
  X.cissp.questions.push(
    { id: "cissp-q9", domain: 2, tag: "Scoping", stem: "Removing an inapplicable mainframe control from a purely cloud-native SaaS assessment is an example of:", options: ["Scoping", "Aggregation", "Inference", "Data Remanence"], answer: 0, rationale: "Scoping excludes baseline controls that do not apply to the target environment; tailoring adjusts applicable control parameters." },
    { id: "cissp-q10", domain: 3, tag: "Fire Safety", stem: "Which sprinkler system is BEST suited for a staffed data center to prevent accidental water leaks while still suppressing real fires?", options: ["Wet-pipe continuous water", "Pre-action sprinkler system", "Open deluge system", "Unmonitored CO2 flood"], answer: 1, rationale: "Pre-action requires two triggers (smoke detection + heat melting sprinkler head) before water enters pipes — protecting gear and people." },
    { id: "cissp-q11", domain: 1, tag: "IP Law", stem: "A software company wants to protect its proprietary pricing algorithm forever without publicly disclosing how it works. Which IP protection fits BEST?", options: ["Patent", "Trade Secret", "Trademark", "Public GPL License"], answer: 1, rationale: "Patents require public disclosure and expire; Trade Secrets last indefinitely as long as reasonable secrecy controls stay active." },
    { id: "cissp-q12", domain: 4, tag: "Zero Trust", stem: "In NIST SP 800-207 Zero Trust Architecture, which component intercepts traffic and actually enforces allow/deny access decisions?", options: ["Policy Enforcement Point (PEP)", "DNS Resolver", "NTP Server", "Audit Printer"], answer: 0, rationale: "The PDP decides based on policy/context; the PEP sits inline and enforces the decision." },
    { id: "cissp-q13", domain: 6, tag: "Pen Test", stem: "Before any external vendor begins penetration testing, what MUST be signed first?", options: ["Press release", "Written Authorization & Rules of Engagement (RoE)", "Purchase order after completion", "NDA after data leak"], answer: 1, rationale: "Explicit written scope, testing windows, and authorization protect both client and tester legally and operationally." },
    { id: "cissp-q14", domain: 7, tag: "e-Discovery", stem: "As soon as an organization reasonably anticipates litigation involving deleted chats, what action is legally required?", options: ["Empty all archive buckets immediately", "Issue a Legal Hold suspending normal deletion/retention schedules", "Format executive laptops", "Disable SIEM logging"], answer: 1, rationale: "Failing to preserve relevant records under a Legal Hold can trigger severe court spoliation sanctions." },
    { id: "cissp-q15", domain: 8, tag: "DB Sec", stem: "An analyst queries average salaries of a 1-person department and deduces the manager's exact pay. Which database risk occurred?", options: ["Inference", "Buffer Overflow", "SYN Flood", "CSRF"], answer: 0, rationale: "Inference allows deducing restricted information from permitted summary queries." },
    { id: "cissp-q16", domain: 5, tag: "MFA", stem: "Which MFA method provides the strongest protection against adversary-in-the-middle (AiTM) real-time phishing proxies?", options: ["SMS OTP", "Email magic link", "Phishing-resistant FIDO2/WebAuthn passkey bound to origin domain", "Security question"], answer: 2, rationale: "FIDO2 cryptographically binds authentication to the real site origin, neutralizing lookalike proxy relays." }
  );
  X.cissp.flashcards.push(
    { id: "cissp-f8", domain: 1, tag: "Law", term: "Patent vs. Trade Secret", prompt: "Public disclosure vs. perpetual secrecy?", def: "Patent grants temporary monopoly after public disclosure. Trade Secret lasts forever while actively kept secret.", example: "Secret algorithm = Trade Secret." },
    { id: "cissp-f9", domain: 3, tag: "Physical", term: "Pre-Action Sprinkler", prompt: "Why favored in server rooms?", def: "Pipes stay dry until BOTH fire detection triggers AND heat fuses a sprinkler head — avoids accidental floods.", example: "Balances electronics & human safety." },
    { id: "cissp-f10", domain: 3, tag: "Physical", term: "CPTED", prompt: "Meaning of CPTED?", def: "Crime Prevention Through Environmental Design — lighting, sightlines, landscaping, and natural access control.", example: "No blind alcoves near doors." },
    { id: "cissp-f11", domain: 4, tag: "ZTA", term: "PDP vs. PEP", prompt: "Decision vs. enforcement?", def: "Policy Decision Point evaluates identity/context rules. Policy Enforcement Point blocks or allows the connection.", example: "Core NIST SP 800-207 split." },
    { id: "cissp-f12", domain: 6, tag: "Test", term: "Gray-Box Pen Test", prompt: "Why often highest ROI?", def: "Provides partial creds/architecture docs to test high-value business logic without wasting days on blind discovery.", example: "Best simulates insider/compromised user." },
    { id: "cissp-f13", domain: 7, tag: "Legal", term: "Legal Hold", prompt: "Immediate trigger?", def: "Reasonably anticipated litigation requires suspending auto-deletion of relevant emails, chats, and logs.", example: "Prevents spoliation penalties." },
    { id: "cissp-f14", domain: 8, tag: "DB", term: "Aggregation vs. Inference", prompt: "Summing up vs. deducing?", def: "Aggregation = combining many low-sensitivity rows into sensitive totals. Inference = deducing hidden secrets indirectly.", example: "Querying 1-person dept avg salary." }
  );
  X.cissp.cheatSheets.push({
    title: "Physical Safety & DR Testing", kicker: "DOMAINS 3 & 7", headers: ["Item", "Exam Anchor"],
    rows: [["Fire Class C", "Energized electrical equipment (non-conductive agent)"], ["Pre-Action", "Dry pipe; needs smoke + heat to release"], ["Checklist / Tabletop", "Paper review / verbal walkthrough (zero risk)"], ["Parallel Test", "Runs DR live alongside untouched prod"], ["Full Interruption", "Shuts down prod (highest risk)"]]
  });

  // -------------------- CCSP --------------------
  addConcepts("ccsp", {
    1: [{
      id: "ccsp-d1-c2", title: "Cloud Reference Architecture & Security by Design", tag: "Core",
      summary: "Design multi-tenant cloud platforms assuming noisy neighbors, regional outages, and API abuse.",
      bullets: [
        "Hypervisor & Tenant Isolation: Strict namespace, memory, and VPC isolation between unrelated customers.",
        "Shared Fate (beyond Shared Responsibility): Providers offer opinionated secure landing zones & default-deny blueprints.",
        "Evaluating CSPs: Check CSA STAR Registry, SOC 2 Type II, ISO 27017/27018, and regional exit plans."
      ],
      example: "Deploying separate cloud accounts/projects for Prod, Staging, and Dev enforces hard blast-radius boundaries."
    }],
    2: [{
      id: "ccsp-d2-c2", title: "Cloud Data Lifecycle & DSPM", tag: "High-Yield",
      summary: "Track every stage: Create → Store → Use → Share → Archive → Destroy.",
      bullets: [
        "DSPM (Data Security Posture Management): Auto-discovers shadow sensitive datasets across buckets, lakes, and warehouses.",
        "DLP (Data Loss Prevention): Inspects egress, SaaS shares, and clipboard/API payloads for PII or secrets.",
        "Bit-Splitting / Erasure Coding improves durability across zones; WORM/Object Lock blocks ransomware tampering."
      ],
      example: "Enabling BigQuery/Snowflake column-level masking keeps analysts productive without exposing raw SSNs."
    }],
    3: [{
      id: "ccsp-d3-c2", title: "Cloud BC/DR & Multi-Region Resilience", tag: "Core",
      summary: "Don't rely on a single availability zone — decouple compute from stateful data replication.",
      bullets: [
        "AZ vs. Region Failure: Multi-AZ survives a building outage; Multi-Region survives a regional disaster or power grid loss.",
        "Pilot Light (minimal core DB running) → Warm Standby (scaled-down live stack) → Active-Active (full multi-region).",
        "Cross-Account Immutable Backups defeat compromised production admin credentials."
      ],
      example: "Copying nightly DB snapshots to a separate locked backup account stops attackers who own prod IAM from wiping backups."
    }],
    4: [{
      id: "ccsp-d4-c2", title: "Secure Cloud CI/CD, IaC & AI Workloads", tag: "High-Yield",
      summary: "Every cloud misconfiguration starts as an unchecked Terraform line, container layer, or overly broad IAM role.",
      bullets: [
        "IaC Scanning (Checkov / tfsec / Trivy): Catch public buckets, unencrypted disks, and wildcard `*` policies pre-merge.",
        "WAF / WAAP: Layer-7 inspection covering OWASP Top 10, bots, API schemas, and DDoS bursts.",
        "AI Model Hosting: Sanitize RAG retrieval sources, isolate tenant vector indexes, and apply prompt/egress guardrails."
      ],
      example: "Running Checkov in GitHub Actions blocks a PR trying to open port 22 to `0.0.0.0/0` before it reaches staging."
    }],
    5: [{
      id: "ccsp-d5-c2", title: "Cloud Logging, SIEM & CIEM", tag: "High-Yield",
      summary: "Visibility across ephemeral workloads requires exporting API control-plane logs immediately to immutable storage.",
      bullets: [
        "Control-Plane Audit Logs: Capture every IAM grant, bucket policy edit, and key access — export centrally so attackers can't delete them.",
        "CIEM (Cloud Infrastructure Entitlement Management): Continuously finds unused/excessive permissions across human and machine roles.",
        "VPC Flow Logs reveal anomalous egress spikes and crypto-mining C2 beacons."
      ],
      example: "CIEM flags a service account granted `Storage Admin` that only read one bucket in 90 days, enabling least-privilege tightening."
    }],
    6: [{
      id: "ccsp-d6-c2", title: "e-Discovery, Audits & Shared Legal Duties", tag: "Core",
      summary: "Cross-border cloud contracts must define clear breach notification clocks and legal cooperation duties.",
      bullets: [
        "Cloud e-Discovery: Confirm searchability across SaaS chats, emails, and snapshots without leaking other tenants' data.",
        "Subpoenas & Law Enforcement: CSPs should notify customers where legally permitted before handing over data.",
        "Gap Analysis: Map CSP shared-responsibility matrix directly against GDPR, HIPAA BAA, and PCI DSS AOC."
      ],
      example: "Signing a HIPAA Business Associate Agreement (BAA) before putting PHI inside a cloud storage bucket."
    }]
  });
  X.ccsp.questions.push(
    { id: "ccsp-q7", domain: 2, tag: "Lifecycle", stem: "What are the six classic stages of the Cloud Data Lifecycle in exact order?", options: ["Create, Store, Use, Share, Archive, Destroy", "Encrypt, Delete, Zip, Email, Log, Print", "Scan, Patch, Reboot, Copy, Drop, Audit", "Plan, Buy, Rack, Wire, Boot, Sell"], answer: 0, rationale: "CCSP tracks security controls across Create → Store → Use → Share → Archive → Destroy." },
    { id: "ccsp-q8", domain: 5, tag: "CIEM", stem: "Which cloud security capability specifically analyzes human and service-account entitlements to eliminate excessive unused IAM permissions?", options: ["CIEM", "DHCP", "RADIUS", "NTP"], answer: 0, rationale: "CIEM continuously detects permission creep and recommends least-privilege cloud IAM policies." },
    { id: "ccsp-q9", domain: 3, tag: "BC/DR", stem: "Why should immutable cloud backups be replicated into a SEPARATE isolated cloud account/project?", options: ["To increase egress fees", "So a compromised production admin role cannot delete both live data and backups", "To disable encryption", "To bypass MFA"], answer: 1, rationale: "Cross-account separation breaks blast radius during ransomware or malicious-insider incidents." },
    { id: "ccsp-q10", domain: 4, tag: "IaC", stem: "Which practice catches misconfigured public storage buckets and `0.0.0.0/0` SSH rules BEFORE infrastructure reaches cloud production?", options: ["IaC static scanning (e.g., Checkov/Trivy) in CI/CD", "Deleting audit logs", "Disabling MFA", "Manual post-breach review"], answer: 0, rationale: "Shift-left IaC scanning catches posture flaws directly inside pull requests." },
    { id: "ccsp-q11", domain: 6, tag: "Compliance", stem: "Before storing protected health information (PHI) in a public cloud platform, what contract MUST be executed with the CSP?", options: ["Marketing NDA only", "Business Associate Agreement (BAA)", "DNS zone transfer", "Press kit"], answer: 1, rationale: "HIPAA requires a signed BAA defining how cloud processors safeguard PHI." },
    { id: "ccsp-q12", domain: 1, tag: "NIST", stem: "Which of the following is NOT one of the 5 NIST cloud computing essential characteristics?", options: ["Rapid elasticity", "Measured service", "Resource pooling", "Mandatory dedicated single-user cabling"], answer: 3, rationale: "The 5 are: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, and Measured service." }
  );
  X.ccsp.flashcards.push(
    { id: "ccsp-f7", domain: 1, tag: "NIST", term: "5 Cloud Characteristics", prompt: "Name all 5 NIST traits.", def: "On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.", example: "Core Cloud 101 definition." },
    { id: "ccsp-f8", domain: 2, tag: "Data", term: "DSPM", prompt: "What does DSPM discover?", def: "Data Security Posture Management finds shadow/unclassified sensitive data and exposure paths across clouds.", example: "Locates unencrypted PII dumps automatically." },
    { id: "ccsp-f9", domain: 3, tag: "DR", term: "Pilot Light vs. Warm Standby", prompt: "Minimal DB vs. scaled-down stack?", def: "Pilot Light keeps core DB running & compute off. Warm Standby runs a scaled-down live stack ready to burst.", example: "Cost vs. RTO ladder." },
    { id: "ccsp-f10", domain: 4, tag: "AppSec", term: "BOLA (API1)", prompt: "Why is BOLA the #1 API threat?", def: "Failing to verify object-level ownership lets attackers swap IDs to access other tenants' data.", example: "Check tenant/owner on every query." },
    { id: "ccsp-f11", domain: 5, tag: "IAM", term: "CIEM", prompt: "What risk does CIEM shrink?", def: "Cloud Infrastructure Entitlement Management detects unused/over-permissive IAM roles across humans & bots.", example: "Replaces wildcard admin permissions." },
    { id: "ccsp-f12", domain: 6, tag: "Contract", term: "Data Residency vs. Sovereignty", prompt: "Location vs. governing law?", def: "Residency = physical country/region where data sits. Sovereignty = which nation's laws apply.", example: "Cross-border transfers need both checked." }
  );
  X.ccsp.cheatSheets.push({
    title: "NIST Cloud Models & Audits", kicker: "DOMAINS 1 & 6", headers: ["Standard / Pattern", "Key Takeaway"],
    rows: [["CSA STAR", "Self-assessment → 3rd-party → continuous cloud trust"], ["Pilot Light", "Core DB replicated; compute spins up on failover"], ["Warm Standby", "Scaled-down live stack; fast RTO"], ["Cross-Account Backup", "Isolates backups from prod admin compromise"]]
  });

  // -------------------- CGRC --------------------
  addConcepts("cgrc", {
    1: [{ id: "cgrc-d1-c2", title: "Enterprise Risk Framing & Organizational Inputs", tag: "Core", summary: "Effective GRC starts with organization-wide risk tolerance before touching individual systems.", bullets: ["Risk Framing outputs: assumptions, constraints, risk tolerance, and prioritization rules.", "Governance alignment ties privacy/security goals directly to mission objectives and legal obligations."], example: "Standardizing risk scoring criteria org-wide prevents different BUs from rating identical gaps differently." }],
    2: [{ id: "cgrc-d2-c2", title: "System Interconnections & Boundary Agreements", tag: "Core", summary: "Unmapped APIs and partner feeds break authorization boundaries silently.", bullets: ["ISA (Interconnection Security Agreement): Technical security controls between connected systems.", "MOU/MOA: Management/operational responsibilities and terms between partner organizations."], example: "Requiring an ISA before peering a vendor SFTP server into your internal staging environment." }],
    3: [{ id: "cgrc-d3-c2", title: "Control Baselines, Overlays & Tailoring", tag: "High-Yield", summary: "Start from the selected impact baseline, then tailor thoughtfully and justify every change.", bullets: ["Overlays adjust baselines for specific environments (cloud, privacy, ICS/OT).", "Compensating controls bridge constraints without silently lowering assurance."], example: "Applying a privacy overlay adds consent, minimization, and DSR handling controls beyond baseline IT security." }],
    4: [{ id: "cgrc-d4-c2", title: "Privacy Impact Assessments & Control Evidence", tag: "Core", summary: "Map personal data flows early and collect repeatable, timestamped evidence as controls roll out.", bullets: ["PIA/DPIA identifies privacy risks before collecting or sharing sensitive personal data.", "Collect artifacts continuously (exports, PR approvals, log configs) rather than scrambling pre-audit."], example: "Automated quarterly IAM review exports serve directly as ready-to-audit evidence." }],
    5: [{ id: "cgrc-d5-c2", title: "Assessment Sampling & Finding Severity", tag: "Core", summary: "Auditors test representative samples and rate findings objectively on likelihood × impact.", bullets: ["Risk Determination factors: Threat capability, vulnerability severity, existing mitigations, mission impact.", "Root-cause notes prevent repeat findings across subsequent audit cycles."], example: "Finding 2 of 25 sampled leaver accounts still active flags a systemic offboarding control gap." }],
    6: [{ id: "cgrc-d6-c2", title: "Residual Risk & Executive Risk Acceptance", tag: "Must Know", summary: "No system has zero risk — residual risk must be explicit, documented, and accepted by the AO.", bullets: ["Inherent Risk (no controls) → Mitigations → Residual Risk (remaining exposure).", "IATO (Interim ATO) grants temporary operation under strict conditions/time limits."], example: "Documenting a 90-day POA&M milestone with compensating WAF rules justifies an interim ATO." }],
    7: [{ id: "cgrc-d7-c2", title: "Configuration Drift & Retirement Sign-Off", tag: "Core", summary: "Authorized systems erode quickly without drift detection and formal end-of-life disposal.", bullets: ["Monitor KRI thresholds (MFA %, patch SLA, open High findings) continuously.", "Decommissioning requires owner sign-off, key/cert revocation, data archival, and media sanitization."], example: "Removing a retired app from the authorization boundary closes ongoing scan/audit noise cleanly." }]
  });
  X.cgrc.questions.push(
    { id: "cgrc-q8", domain: 2, tag: "Agreements", stem: "Which agreement specifies the technical security requirements for data flowing between two interconnected IT systems?", options: ["ISA (Interconnection Security Agreement)", "Marketing flyer", "Employee handbook", "VLAN tag"], answer: 0, rationale: "ISAs document technical controls, ports, encryption, and interface obligations; MOUs cover management expectations." },
    { id: "cgrc-q9", domain: 3, tag: "Tailoring", stem: "Adding specialized privacy and cloud controls on top of a base NIST 800-53 baseline is called applying an:", options: ["Overlay", "ARP cache", "Overflow", "ICMP redirect"], answer: 0, rationale: "Overlays specialize a standard baseline for specific domains such as cloud, privacy, or OT." },
    { id: "cgrc-q10", domain: 4, tag: "Privacy", stem: "Before launching a new HR system processing biometric attendance data, which analysis should be completed?", options: ["Privacy Impact Assessment (PIA / DPIA)", "BGP hijack", "DNS zone cut", "Cable crimp test"], answer: 0, rationale: "PIAs/DPIAs evaluate privacy risks, necessity, proportionality, and safeguards prior to launch." },
    { id: "cgrc-q11", domain: 1, tag: "RMF", stem: "What is the FIRST step of the NIST Risk Management Framework (RMF)?", options: ["Prepare", "Authorize", "Monitor", "Assess"], answer: 0, rationale: "NIST RMF Rev. 2 added Prepare before Categorize to establish org-wide governance, roles, and risk framing." },
    { id: "cgrc-q12", domain: 6, tag: "Risk", stem: "Risk that still remains AFTER planned security controls are implemented is called:", options: ["Inherent Risk", "Residual Risk", "Zero Risk", "Avoided Risk"], answer: 1, rationale: "Residual risk is what the Authorizing Official explicitly evaluates and accepts or rejects." }
  );
  X.cgrc.flashcards.push(
    { id: "cgrc-f7", domain: 2, tag: "Agreements", term: "ISA vs. MOU", prompt: "Technical vs. organizational?", def: "ISA specifies technical interface security controls; MOU/MOA specifies management roles & responsibilities.", example: "Pair both for partner links." },
    { id: "cgrc-f8", domain: 3, tag: "Controls", term: "Control Overlay", prompt: "Purpose of an overlay?", def: "Tailors a general baseline (like NIST 800-53) for a specific context such as cloud, privacy, or industrial control.", example: "FedRAMP uses tailored baselines." },
    { id: "cgrc-f9", domain: 4, tag: "Privacy", term: "PIA / DPIA", prompt: "When do you run it?", def: "Before building or modifying processing that involves sensitive or high-risk personal data.", example: "Mandatory under GDPR Art. 35." },
    { id: "cgrc-f10", domain: 6, tag: "Risk", term: "Inherent vs. Residual Risk", prompt: "Before vs. after controls?", def: "Inherent = raw risk with zero controls. Residual = remaining risk after controls operate.", example: "AO signs off residual risk." },
    { id: "cgrc-f11", domain: 3, tag: "Controls", term: "Common vs. Hybrid Control", prompt: "Fully shared vs. split?", def: "Common/Inherited = fully provided by org/CSP. Hybrid = shared implementation between platform and system team.", example: "DC locks vs. IAM MFA policy." },
    { id: "cgrc-f12", domain: 7, tag: "Ops", term: "ISCM", prompt: "What does ISCM enable?", def: "Information Security Continuous Monitoring replaces static point-in-time audits with ongoing telemetry.", example: "Supports ongoing authorization." }
  );
  X.cgrc.cheatSheets.push({
    title: "Governance Agreements & Privacy", kicker: "DOMAINS 2–4", headers: ["Term", "Meaning"],
    rows: [["ISA", "Technical security agreement for system links"], ["MOU / MOA", "Management roles & expectations"], ["Overlay", "Domain-specific control tailoring (cloud/privacy)"], ["PIA / DPIA", "Pre-launch privacy risk assessment"]]
  });

  // -------------------- CSSLP --------------------
  addConcepts("csslp", {
    1: [{ id: "csslp-d1-c2", title: "Least Common Mechanism & Complete Mediation", tag: "Core", summary: "Verify every single request — never trust cached client flags or shared global state.", bullets: ["Complete Mediation: Check authorization on every access request, not only at initial login.", "Least Common Mechanism: Minimize shared mutable state across security boundaries."], example: "Re-verifying session privileges on every sensitive API call catches immediately revoked accounts." }],
    2: [{ id: "csslp-d2-c2", title: "Security Champions & Release Metrics", tag: "Core", summary: "Security scales across dozens of squads by embedding trained developers, not hiring endless gatekeepers.", bullets: ["Track MTTR for critical CVEs, % repos with branch protection, and defect escape rate to prod."], example: "One Security Champion per squad reviews threat models early and triages PR alerts fast." }],
    3: [{ id: "csslp-d3-c2", title: "Functional vs. Non-Functional Security Specs", tag: "Core", summary: "Vague goals like 'make it secure' cannot be tested — write measurable acceptance criteria.", bullets: ["Good NFR: 'Reject logins after 5 failures for 15 min; store passwords with Argon2id; encrypt PII with AES-256.'"], example: "Linking security acceptance tests directly to Jira tickets ensures QA verifies every requirement." }],
    4: [{ id: "csslp-d4-c2", title: "Secure API, Microservices & Auth Patterns", tag: "High-Yield", summary: "Centralize identity at the gateway AND validate fine-grained object authorization inside every service.", bullets: ["Use short-lived JWTs with strict `alg`, `iss`, `aud`, and `exp` verification — never accept `alg: none`.", "Mutual TLS (mTLS) authenticates service-to-service traffic inside Kubernetes/mesh."], example: "Validating both signature AND tenant claim inside every downstream microservice blocks lateral spoofing." }],
    5: [{ id: "csslp-d5-c2", title: "Memory Safety, Race Conditions & Safe Errors", tag: "Core", summary: "Eliminate leaks in stack traces and prevent TOCTOU races in financial or file workflows.", bullets: ["TOCTOU (Time-of-Check to Time-of-Use): Use atomic DB transactions/locks so balances can't double-spend.", "Safe Error Handling: Show generic messages to users; send detailed correlation IDs only to internal logs."], example: "Returning 'HTTP 500 — Ref ID #9a2f' keeps SQL table names and stack traces hidden from attackers." }],
    6: [{ id: "csslp-d6-c2", title: "Regression Security Tests & Triage Discipline", tag: "Core", summary: "Every fixed vulnerability deserves a permanent automated regression test so it never returns.", bullets: ["Pair manual code review (business logic flaws!) with automated scanners (known patterns).", "Suppress false positives with documented justification + expiration date."], example: "Adding a `pytest` IDOR test after patching `/invoices/{id}` stops future refactors from reintroducing it." }],
    7: [{ id: "csslp-d7-c2", title: "Signing Releases & Runtime Feedback Loops", tag: "Core", summary: "Close the loop from production telemetry back into backlog prioritization.", bullets: ["Sign container images/artifacts (Sigstore/Cosign) and verify signatures at admission time.", "Publish a `security.txt` (RFC 9116) policy for coordinated vulnerability disclosure."], example: "Kubernetes admission controller blocks unsigned or un-scanned container images from deploying to prod." }],
    8: [{ id: "csslp-d8-c2", title: "Typosquatting, Lockfiles & SLSA Provenance", tag: "High-Yield", summary: "Attackers increasingly poison build pipelines and package registries rather than app code directly.", bullets: ["Typosquatting / Dependency Confusion: Pin private registry scopes and commit lockfiles with SHA integrity hashes.", "SLSA levels harden build isolation, source review, and signed provenance attestations."], example: "Blocking AI-hallucinated nonexistent package names prevents slopsquatting installs in CI." }]
  });
  X.csslp.questions.push(
    { id: "csslp-q7", domain: 1, tag: "Design", stem: "Checking authorization on every single API request rather than caching permission once at login demonstrates:", options: ["Complete Mediation", "Security by Obscurity", "Aggregation", "Least Common Mechanism"], answer: 0, rationale: "Complete mediation ensures permission revocations take effect immediately on every access." },
    { id: "csslp-q8", domain: 5, tag: "Concurrency", stem: "Two simultaneous withdrawal requests check the same account balance before either subtracts it, allowing a double spend. What flaw is this?", options: ["TOCTOU / Race Condition", "XSS", "DNS Poisoning", "Clickjacking"], answer: 0, rationale: "Fix Time-of-Check to Time-of-Use races using atomic database transactions or locking." },
    { id: "csslp-q9", domain: 4, tag: "JWT", stem: "When validating incoming JWT access tokens, which practice is critical?", options: ["Trusting `alg: none` if present", "Enforcing an explicit allowed signing algorithm plus validating `iss`, `aud`, and `exp`", "Storing tokens in URL query strings", "Sharing secrets in public JS"], answer: 1, rationale: "Explicit algorithm allowlists and claim checks prevent token forgery and cross-service replay." },
    { id: "csslp-q10", domain: 5, tag: "Errors", stem: "When a production database query fails unexpectedly, what should the API return to the end user?", options: ["Full SQL stack trace and DB version", "A generic error message with a tracking/correlation ID while logging details internally", "Raw environment variables", "Hardcoded admin credentials"], answer: 1, rationale: "Generic external messages avoid leaking schema/framework details useful to attackers." },
    { id: "csslp-q11", domain: 8, tag: "Supply Chain", stem: "An attacker publishes a malicious package named `reqeusts` hoping devs or CI scripts mistype the real package name. This attack is:", options: ["Typosquatting", "SQL Injection", "ARP Spoofing", "Man-in-the-Disk"], answer: 0, rationale: "Typosquatting exploits misspelled package names; mitigate with lockfiles, review gates, and registry curation." },
    { id: "csslp-q12", domain: 6, tag: "Testing", stem: "Why does manual code review remain necessary alongside automated SAST scanners?", options: ["SAST cannot read source files", "Manual reviewers catch complex business-logic and authorization flaws automated rules miss", "SAST only runs on printers", "Reviews replace unit tests"], answer: 1, rationale: "Automated tools excel at patterns; humans excel at intent, context, and logic abuse." }
  );
  X.csslp.flashcards.push(
    { id: "csslp-f7", domain: 1, tag: "Design", term: "Complete Mediation", prompt: "When should access be checked?", def: "On EVERY request to every object — never assume a prior login check still holds.", example: "Catches mid-session role revocations." },
    { id: "csslp-f8", domain: 5, tag: "Race", term: "TOCTOU", prompt: "What does TOCTOU stand for?", def: "Time-of-Check to Time-of-Use race condition where state shifts between check and action.", example: "Prevent with atomic DB transactions." },
    { id: "csslp-f9", domain: 4, tag: "Auth", term: "mTLS", prompt: "Difference from standard TLS?", def: "Mutual TLS verifies certificates for BOTH server and client — ideal for zero-trust service-to-service traffic.", example: "Used inside service meshes." },
    { id: "csslp-f10", domain: 8, tag: "Supply", term: "SLSA", prompt: "Goal of SLSA levels?", def: "Hardens software build integrity & produces verifiable provenance proving artifacts came from reviewed source.", example: "Blocks compromised CI tampering." },
    { id: "csslp-f11", domain: 8, tag: "Supply", term: "Dependency Confusion", prompt: "How does it hijack builds?", def: "Publishes a higher-version public package matching an internal private package name.", example: "Scope private registries strictly." },
    { id: "csslp-f12", domain: 7, tag: "Ops", term: "security.txt (RFC 9116)", prompt: "Purpose on websites?", def: "Machine-readable disclosure contact telling security researchers how to safely report vulnerabilities.", example: "Hosted at `/.well-known/security.txt`." }
  );
  X.csslp.cheatSheets.push({
    title: "Supply Chain & Release Gates", kicker: "DOMAINS 7 & 8", headers: ["Control", "Protects Against"],
    rows: [["SBOM (SPDX/CycloneDX)", "Blind spots during library zero-days"], ["Lockfiles + Hashes", "Unpinned upstream version swaps"], ["Sigstore / Signing", "Tampered container images/binaries"], ["security.txt", "Chaotic vulnerability reporting"]]
  });

  // -------------------- ISSAP --------------------
  addConcepts("issap", {
    1: [{ id: "issap-d1-c2", title: "Risk-Driven Reference Architectures", tag: "Executive", summary: "Translate regulatory mandates and threat landscapes into reusable blueprints developers actually want to adopt.", bullets: ["Embed guardrails into golden templates (landing zones, hardened Helm charts, standardized API gateways)."], example: "Default-encrypted landing zones remove manual security tickets for every new microservice." }],
    2: [{ id: "issap-d2-c2", title: "TOGAF ADM & Architectural Threat Modeling", tag: "Core", summary: "Pair enterprise capability maps (TOGAF) with security attribute traceability (SABSA) and STRIDE/LINDDUN.", bullets: ["Use architecture decision records (ADRs) to capture security trade-offs, assumptions, and review dates."], example: "LINDDUN extends threat modeling specifically to privacy risks (linkability, identifiability, non-repudiation)." }],
    3: [{ id: "issap-d3-c2", title: "Crypto Agility & Post-Quantum Readiness", tag: "Modern", summary: "Design cryptographic interfaces so algorithms and key lengths can be rotated without rewriting apps.", bullets: ["Inventory where RSA/ECC/TLS/keys live across services to plan smooth migration to PQC standards (ML-KEM, ML-DSA)."], example: "Abstracting signing behind a KMS API makes algorithm upgrades a config change rather than a code rewrite." }],
    4: [{ id: "issap-d4-c2", title: "Zero Trust Access Plane & PAM Architecture", tag: "High-Yield", summary: "Consolidate human, workload, third-party, and AI agent auth onto strong policy decision points.", bullets: ["Separate break-glass identity paths from normal SSO so an IdP outage never locks admins out permanently."], example: "Hardware-backed out-of-band break-glass accounts stored in physical safe deposit procedures." }]
  });
  X.issap.questions.push(
    { id: "issap-q6", domain: 2, tag: "Privacy", stem: "Which threat-modeling framework focuses specifically on privacy risks such as linkability and identifiability?", options: ["LINDDUN", "OSPF", "SNMP", "RADIUS"], answer: 0, rationale: "LINDDUN mirrors STRIDE but targets privacy threats across system data flows." },
    { id: "issap-q7", domain: 3, tag: "Crypto", stem: "Designing applications so encryption algorithms can be swapped cleanly as quantum-resistant standards mature is called:", options: ["Crypto Agility", "Security by Obscurity", "Static Hardcoding", "Port Mirroring"], answer: 0, rationale: "Crypto agility minimizes rewrite cost during algorithm deprecations or PQC migration." },
    { id: "issap-q8", domain: 4, tag: "IAM", stem: "Why should enterprise architects maintain separate break-glass accounts outside primary cloud SSO?", options: ["To skip MFA forever", "To guarantee emergency recovery access if the primary IdP suffers an outage", "To share passwords in chat", "To reduce log size"], answer: 1, rationale: "Out-of-band break-glass accounts prevent catastrophic lockouts during identity-provider outages." },
    { id: "issap-q9", domain: 3, tag: "Hardware", stem: "Which hardware component securely generates, stores, and performs cryptographic operations inside a tamper-resistant boundary?", options: ["HSM (Hardware Security Module)", "Hub", "Patch cable", "Monitor bezel"], answer: 0, rationale: "HSMs protect high-value root and CA private keys in FIPS-validated physical boundaries." },
    { id: "issap-q10", domain: 1, tag: "Paved Road", stem: "What is the main architectural advantage of offering pre-hardened golden Terraform modules?", options: ["Developers adopt secure defaults effortlessly with fewer review bottlenecks", "Disabling audit logging", "Eliminating encryption", "Removing access control"], answer: 0, rationale: "Golden paved-road templates bake controls directly into engineering velocity." },
    { id: "issap-q11", domain: 2, tag: "Docs", stem: "Which concise document records why an architect selected one security pattern over rejected alternatives?", options: ["ADR (Architecture Decision Record)", "DNS TXT record", "ARP table", "DHCP lease"], answer: 0, rationale: "ADRs preserve context, trade-offs, and risk acceptance rationale for future teams and auditors." },
    { id: "issap-q12", domain: 4, tag: "Identity", stem: "Which open standard lets workloads authenticate to each other cryptographically inside dynamic Kubernetes clusters without static secrets?", options: ["SPIFFE / SPIRE", "Telnet", "SNMPv1", "FTP"], answer: 0, rationale: "SPIFFE/SPIRE issues short-lived verifiable workload identities (SVIDs) dynamically." }
  );
  X.issap.flashcards.push(
    { id: "issap-f6", domain: 3, tag: "Crypto", term: "Crypto Agility", prompt: "Why critical in 2026+?", def: "Ability to swap algorithms/keys cleanly (e.g., toward post-quantum ML-KEM/ML-DSA) without major rewrites.", example: "Abstract crypto behind KMS/APIs." },
    { id: "issap-f7", domain: 2, tag: "Privacy", term: "LINDDUN", prompt: "Threat model counterpart for privacy?", def: "Systematic framework covering Linkability, Identifiability, Non-repudiation, Detectability, Disclosure, Unawareness, Non-compliance.", example: "Pairs with STRIDE." },
    { id: "issap-f8", domain: 2, tag: "Docs", term: "ADR", prompt: "Architecture Decision Record?", def: "Short versioned note documenting context, decision, alternatives, and security trade-offs.", example: "Stored right inside Git." },
    { id: "issap-f9", domain: 4, tag: "IAM", term: "Break-Glass Account", prompt: "Key design controls?", def: "Separate from SSO, strong hardware MFA, sealed credentials, immediate high-severity SIEM alert on use.", example: "Recovers from IdP outages." },
    { id: "issap-f10", domain: 3, tag: "Trust", term: "HSM", prompt: "Key protection benefit?", def: "Tamper-resistant hardware device preventing private key extraction while executing signing/encryption inside.", example: "Root CA & payment PIN keys." },
    { id: "issap-f11", domain: 4, tag: "IAM", term: "SPIFFE / SVID", prompt: "Solves what cloud problem?", def: "Gives ephemeral containers cryptographic short-lived identities automatically.", example: "Zero hardcoded service secrets." },
    { id: "issap-f12", domain: 1, tag: "Pattern", term: "Golden Paved Road", prompt: "Why better than manual gates?", def: "Pre-hardened templates make the secure architecture also the fastest path for developers.", example: "Org Terraform landing zones." }
  );
  X.issap.cheatSheets.push(
    { title: "Resilience & Trust Primitives", kicker: "DOMAIN 3 · INFRA", headers: ["Primitive", "Guarantee"], rows: [["TPM / Secure Boot", "Verified boot chain from silicon"], ["HSM", "Non-exportable high-value keys"], ["Cell Architecture", "Bounded blast radius per shard"], ["Crypto Agility", "Seamless PQC/cipher transitions"]] },
    { title: "Enterprise IAM Patterns", kicker: "DOMAIN 4 · IAM", headers: ["Pattern", "Use Case"], rows: [["OIDC WIF / SPIFFE", "Secretless workload identity"], ["Break-Glass", "Out-of-band IdP outage recovery"], ["PDP / PEP", "Zero Trust policy split"], ["SAML / OIDC", "Human federated SSO"]] }
  );

  // -------------------- ISSEP --------------------
  addConcepts("issep", {
    1: [{ id: "issep-d1-c2", title: "System Context, Stakeholders & Constraints", tag: "Core", summary: "Define operational environment, adversaries, safety rules, and mission criticality before drafting designs.", bullets: ["Capture both functional needs and protection/survivability requirements under hostile conditions."], example: "Identifying intermittent radio links early prevents designing a control dependent on live cloud lookups." }],
    2: [{ id: "issep-d2-c2", title: "Resilience Engineering & Fault Analysis", tag: "Core", summary: "Engineer graceful degradation so critical functions survive partial failure or active attack.", bullets: ["Use FMEA / Fault Tree Analysis and Cyber Resiliency techniques (diversity, segmentation, recovery)."], example: "Building dual independent control paths avoids a single shared software bug halting operations." }],
    3: [{ id: "issep-d3-c2", title: "Interface Control Documents & Secure Integration", tag: "High-Yield", summary: "Breaches frequently exploit mismatched assumptions at component interfaces.", bullets: ["ICDs lock exact protocols, schemas, auth expectations, error handling, and trust boundaries between subsystems."], example: "Enforcing mutual auth and strict payload validation on every ICD boundary between hardware and cloud." }],
    4: [{ id: "issep-d4-c2", title: "Developmental vs. Acceptance Testing", tag: "Core", summary: "Test security progressively from isolated units through full operational acceptance.", bullets: ["DT&E verifies specs inside controlled lab rigs; OT&E validates mission resilience under realistic operational stress."], example: "Stress-testing failover under simulated packet loss before signing Operational Readiness Review (ORR)." }],
    5: [{ id: "issep-d5-c2", title: "Configuration Baselines & Change Control Boards", tag: "Core", summary: "Track functional, allocated, and product baselines across hardware/software releases.", bullets: ["Every modification triggers impact analysis, regression testing, and updated traceability matrices."], example: "Maintaining a signed baseline hash lets field engineers spot unauthorized firmware drift instantly." }]
  });
  X.issep.questions.push(
    { id: "issep-q6", domain: 3, tag: "Interfaces", stem: "Which engineering document formally locks protocols, data schemas, and security controls between two interacting subsystems?", options: ["Interface Control Document (ICD)", "Holiday calendar", "Marketing plan", "DNS PTR"], answer: 0, rationale: "ICDs eliminate implicit integration assumptions that attackers often exploit at trust boundaries." },
    { id: "issep-q7", domain: 2, tag: "Resilience", stem: "Designing a critical system to keep essential mission functions operating in a degraded mode during attack demonstrates:", options: ["Graceful Degradation / Cyber Resiliency", "Single Point of Failure", "Open Access", "Technical Debt"], answer: 0, rationale: "Cyber resiliency emphasizes anticipating, withstanding, recovering from, and adapting to adverse conditions." },
    { id: "issep-q8", domain: 4, tag: "Testing", stem: "Which test event checks whether a completed system performs securely inside realistic end-user mission conditions?", options: ["Operational Test & Evaluation (OT&E)", "Spelling check", "Unit typo check", "Cable labeling"], answer: 0, rationale: "OT&E validates real-world operational effectiveness and suitability under mission stress." },
    { id: "issep-q9", domain: 5, tag: "Config Mgmt", stem: "Who reviews proposed engineering changes for security, cost, schedule, and regression impact before approval?", options: ["Configuration / Change Control Board (CCB)", "Anonymous forum", "Unvetted vendor", "Marketing intern"], answer: 0, rationale: "The CCB governs baseline changes across cross-functional engineering and security stakeholders." },
    { id: "issep-q10", domain: 1, tag: "Emergent", stem: "Why can integrating two independently secure components still yield an insecure system?", options: ["Security is an emergent property arising from component interactions and trust assumptions", "Encryption stops working in pairs", "Only hardware matters", "APIs cannot be tested"], answer: 0, rationale: "Systems security engineering examines whole-system interactions, not just isolated parts." },
    { id: "issep-q11", domain: 4, tag: "Assurance", stem: "Which term describes building confidence that a system satisfies specs ('built the system right')?", options: ["Verification", "Validation", "Decommissioning", "Degaussing"], answer: 0, rationale: "Verification checks conformance to written specs; Validation checks mission fitness." },
    { id: "issep-q12", domain: 2, tag: "Analysis", stem: "Which engineering method analyzes how combinations of component faults can trigger an unacceptable top-level failure?", options: ["Fault Tree Analysis (FTA)", "Port Knocking", "Phishing", "SEO Audit"], answer: 0, rationale: "FTA works top-down from unacceptable loss events to uncover contributing fault paths." }
  );
  X.issep.flashcards.push(
    { id: "issep-f5", domain: 3, tag: "Docs", term: "ICD", prompt: "Interface Control Document purpose?", def: "Specifies exact formats, protocols, auth, and security rules across subsystem boundaries.", example: "Prevents integration blind spots." },
    { id: "issep-f6", domain: 2, tag: "Resilience", term: "Graceful Degradation", prompt: "Goal during partial compromise?", def: "Keep core safety/mission functions running safely even if secondary features fail or are isolated.", example: "Read-only emergency mode." },
    { id: "issep-f7", domain: 4, tag: "Testing", term: "DT&E vs. OT&E", prompt: "Lab specs vs. live mission?", def: "DT&E validates technical specs in dev/lab. OT&E validates effectiveness in real mission conditions.", example: "Pre-launch readiness gate." },
    { id: "issep-f8", domain: 5, tag: "CM", term: "CCB", prompt: "Change Control Board role?", def: "Cross-functional board reviewing baseline change impacts before approving deployment.", example: "Prevents unreviewed security regressions." },
    { id: "issep-f9", domain: 1, tag: "SSE", term: "Emergent Property", prompt: "Why whole-system review matters?", def: "Security arises from how parts interact — two secure APIs can still leak via shared tokens.", example: "Core NIST 800-160 principle." },
    { id: "issep-f10", domain: 2, tag: "Risk", term: "Fault Tree Analysis", prompt: "Top-down or bottom-up?", def: "Top-down analysis mapping combinations of failures leading to one unacceptable loss event.", example: "Used in safety-critical engineering." },
    { id: "issep-f11", domain: 1, tag: "Trace", term: "RTM", prompt: "Requirements Traceability Matrix?", def: "Maps every security need forward to design/code/test and backward to stakeholder mission goal.", example: "Spots coverage gaps early." },
    { id: "issep-f12", domain: 5, tag: "Ops", term: "ORR", prompt: "Operational Readiness Review?", def: "Final go-live gate confirming controls, runbooks, monitoring, and trained staff are ready.", example: "Stops half-baked production launches." }
  );
  X.issep.cheatSheets.push(
    { title: "Engineering Artifacts & Gates", kicker: "DOMAINS 1–5", headers: ["Artifact / Gate", "Focus"], rows: [["ICD", "Subsystem interface security & schemas"], ["RTM", "Bidirectional requirement → test proof"], ["CCB", "Formal baseline change approval"], ["ORR", "Go-live operational readiness sign-off"]] },
    { title: "Testing & Resilience", kicker: "DOMAINS 2 & 4", headers: ["Term", "Quick Anchor"], rows: [["DT&E", "Lab technical spec conformance"], ["OT&E", "Real-world mission resilience test"], ["FTA", "Top-down failure path mapping"], ["Key Zeroization", "Wipe HSM keys before disposal"]] }
  );

  // -------------------- ISSMP --------------------
  addConcepts("issmp", {
    1: [{ id: "issmp-d1-c2", title: "Security Charter, Budgeting & Talent Retention", tag: "Executive", summary: "Sustainable security programs pair executive sponsorship with clear charters and cross-trained teams.", bullets: ["CAPEX (hardware/perpetual build) vs. OPEX (SaaS/MSSP subscriptions/staffing).", "Defend budget using avoided business loss (ALE/ROSI) and customer deal-unblocking velocity."], example: "Positioning SOC 2 automation as saving 30% of enterprise sales-cycle friction earns immediate CFO backing." }],
    2: [{ id: "issmp-d2-c2", title: "RFP Security Clauses & Vendor Exit Strategy", tag: "Core", summary: "Embed security, breach-SLA, and clean-exit portability BEFORE signing vendor contracts.", bullets: ["Include incident notice window (e.g., 24h), SOC 2 Type II duty, encryption keys, and data-return/erasure proof."], example: "Negotiating contractual exit export formats early eliminates surprise vendor lock-in fees years later." }],
    3: [{ id: "issmp-d3-c2", title: "Enterprise Risk Register & Prioritization", tag: "Core", summary: "Connect security risk directly to the company's master enterprise risk register reviewed by the Audit Committee.", bullets: ["Track owner, inherent vs. residual risk, treatment plan, budget needed, and due date for every top risk."], example: "Escalating an unpatched legacy ERP past risk-tolerance threshold triggers formal executive decision options." }],
    4: [{ id: "issmp-d4-c2", title: "Security Operations SLAs & Continuous Improvement", tag: "Core", summary: "Measure operational response maturity with MTTD, MTTR, and post-incident action closure rates.", bullets: ["MTTD (Mean Time to Detect) + MTTR (Mean Time to Respond/Contain) quantify SOC speed trends."], example: "Tracking % of post-incident lessons-learned actions completed within 30 days proves real resilience growth." }],
    5: [{ id: "issmp-d5-c2", title: "Executive Tabletop Exercises & Regulatory Clocks", tag: "Core", summary: "Rehearse non-technical leadership decisions (ransom policy, regulator notice, customer comms) before crises hit.", bullets: ["Pre-authorize retainers for IR forensics, breach counsel, and crisis PR before an incident occurs."], example: "Having pre-signed IR retainer rates cuts emergency onboarding from days to under 1 hour." }],
    6: [{ id: "issmp-d6-c2", title: "Ethics Programs & Cross-Border Privacy Governance", tag: "Core", summary: "Build trust globally through documented ethical conduct, whistleblowing channels, and harmonized privacy operations.", bullets: ["Track Data Subject Requests (DSR), breach notification clocks (e.g., 72h GDPR), and cross-border transfer mechanisms."], example: "Maintaining a live Record of Processing Activities (RoPA) streamlines privacy audits across regions." }]
  });
  X.issmp.questions.push(
    { id: "issmp-q6", domain: 1, tag: "Finance", stem: "Buying physical HSM appliances capitalized over 5 years is classified as ____, while a monthly SaaS SIEM subscription is ____:", options: ["CAPEX / OPEX", "OPEX / CAPEX", "ROSI / SLE", "KPI / KRI"], answer: 0, rationale: "CAPEX covers long-term capital assets; OPEX covers recurring operational expenses." },
    { id: "issmp-q7", domain: 4, tag: "SOC Metrics", stem: "Which pair of metrics best tracks how quickly a SOC spots and contains security incidents over time?", options: ["MTTD and MTTR", "SLE and ARO", "CPU and RAM", "DNS and NTP"], answer: 0, rationale: "Mean Time to Detect (MTTD) and Mean Time to Respond/Recover (MTTR) measure SecOps speed and effectiveness." },
    { id: "issmp-q8", domain: 5, tag: "Readiness", stem: "Why do mature CISOs keep pre-negotiated retainer agreements with external IR forensics firms and breach counsel?", options: ["To eliminate all internal controls", "To slash response mobilization time and lock rates before an active crisis hits", "To avoid notifying regulators", "To skip backups"], answer: 1, rationale: "Negotiating contracts during a live ransomware outage wastes precious hours and leverage." },
    { id: "issmp-q9", domain: 2, tag: "M&A", stem: "What is the safest approach immediately after acquiring a subsidiary with unverified security hygiene?", options: ["Connect its flat LAN directly to corporate crown jewels day one", "Keep it segmented behind strict bridge controls until IAM, EDR, and vuln baselines are validated", "Disable all logging during integration", "Delete its backups"], answer: 1, rationale: "Quarantining acquired networks prevents inherited compromises from pivoting into the parent enterprise." },
    { id: "issmp-q10", domain: 3, tag: "ROSI", stem: "A control cuts annual expected risk from $200,000 to $50,000 and costs $50,000/year. What is the ROSI?", options: ["200%", "50%", "0%", "-50%"], answer: 0, rationale: "Risk avoided = $150,000. Net benefit = $150,000 − $50,000 = $100,000. ROSI = $100,000 / $50,000 = 200%." },
    { id: "issmp-q11", domain: 6, tag: "Privacy", stem: "Under GDPR, what is the standard maximum window for notifying the supervisory authority after becoming aware of a qualifying personal data breach?", options: ["72 hours", "30 days", "1 year", "No requirement"], answer: 0, rationale: "GDPR Article 33 sets a 72-hour notification window where feasible." },
    { id: "issmp-q12", domain: 1, tag: "Culture", stem: "Which board-level statement BEST demonstrates business-aligned security reporting?", options: ["'We blocked 12 million port scans last month.'", "'MFA + JIT cut account-takeover risk by 80% and unblocked 4 enterprise deals this quarter.'", "'Our firewall has 942 rules.'", "'Here are 80 raw CVE IDs.'"], answer: 1, rationale: "Executives make funding decisions around risk reduction, compliance, and business enablement." }
  );
  X.issmp.flashcards.push(
    { id: "issmp-f6", domain: 1, tag: "Finance", term: "CAPEX vs. OPEX", prompt: "Upfront asset vs. recurring spend?", def: "CAPEX = long-term purchased assets (HSMs). OPEX = ongoing subscriptions, payroll, and MSSP fees.", example: "Cloud shifts budgets toward OPEX." },
    { id: "issmp-f7", domain: 4, tag: "SecOps", term: "MTTD vs. MTTR", prompt: "Two core SOC speed metrics?", def: "MTTD = average time to detect threats. MTTR = average time to respond/contain/recover.", example: "Track downward trend quarterly." },
    { id: "issmp-f8", domain: 5, tag: "Crisis", term: "IR Retainer", prompt: "Why sign BEFORE a breach?", def: "Locks emergency SLAs, rates, and legal triage access without wasting hours negotiating mid-crisis.", example: "Pair with external breach counsel." },
    { id: "issmp-f9", domain: 6, tag: "Privacy", term: "GDPR 72-Hour Clock", prompt: "Who gets notified within 72h?", def: "Relevant supervisory authority (where feasible) after becoming aware of a qualifying personal data breach.", example: "Triggers crisis workflow fast." },
    { id: "issmp-f10", domain: 6, tag: "Privacy", term: "RoPA", prompt: "Record of Processing Activities?", def: "Live inventory mapping what personal data is processed, purpose, retention, recipients, and safeguards.", example: "Core GDPR Article 30 evidence." },
    { id: "issmp-f11", domain: 2, tag: "M&A", term: "Acquired Network Quarantine", prompt: "Why isolate first?", def: "Prevents unknown inherited threats inside an acquired company from pivoting into core enterprise systems.", example: "Lift only after EDR + SSO reach 100%." },
    { id: "issmp-f12", domain: 4, tag: "Gov", term: "RACI Matrix", prompt: "4 letters stand for?", def: "Responsible (does work), Accountable (1 owner!), Consulted, Informed.", example: "Clarifies MSSP vs. internal duties." }
  );
  X.issmp.cheatSheets.push(
    { title: "SecOps & Crisis Leadership", kicker: "DOMAINS 4 & 5", headers: ["Metric / Control", "Executive Meaning"], rows: [["MTTD", "Avg time to detect intrusion"], ["MTTR", "Avg time to contain & recover"], ["RACI", "1 Accountable owner per action"], ["IR Retainer", "Pre-signed emergency forensics SLA"]] },
    { title: "Global Privacy & Governance", kicker: "DOMAIN 6 · LAW", headers: ["Obligation", "Anchor"], rows: [["GDPR Art. 33", "72h supervisory breach notice"], ["RoPA", "Live inventory of PII processing"], ["Common Controls", "Test once, satisfy many audits"], ["Ethics Hotline", "Safe anonymous reporting path"]] }
  );
})();
