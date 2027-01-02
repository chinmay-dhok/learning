/* Extracted lesson script for week-12-capstone.html (strict CSP) */
const CAP_FILES = [
 {
 title: "secure-notes-saas/ — Complete Portfolio Repository Layout",
 track: "All Phases Unified",
 code: `secure-notes-saas/
├── .github/workflows/
│ └── security-gate.yml # Track 2: Gitleaks + Bandit + pip-audit + Checkov + Pytest
├── app/
│ ├── main.py # Track 1: FastAPI routes with AuthZ ownership checks
│ ├── auth.py # Track 1: Argon2/bcrypt hashing + JWT expiry validation
│ └── db.py # Track 1: Parameterized SQLite queries (zero raw SQL strings)
├── infra/
│ ├── main.tf # Track 4: Checkov-clean private bucket, KMS DB, private SG
│ └── iam_least_privilege.json# Phase 0C + Track 4: Scoped role policy
├── scripts/
│ └── audit_evidence.py # Track 3: Automated SOC 2 / NIST CSF evidence verifier
├── tests/
│ └── test_security.py # Phase 0B + Track 1: Happy-path + IDOR 403 + SQLi negative tests
├── .gitignore # Phase 0A: Blocks .env, *.db, *.pem, .venv/
├── requirements.txt # Pinned CVE-free dependencies verified by pip-audit
├── SECURITY_COMPLIANCE.md # Track 1 STRIDE + Track 3 Risk Register & SOC 2 Matrix
└── README.md # Architecture diagram, how to run tests & scanners locally`
 },
 {
 title: "app/main.py — Ownership-Checked & Parameterized Notes Endpoint",
 track: "Track 1 · App Sec",
 code: `@app.get("/notes/{note_id}")
def read_note(note_id: int, current_user: User = Depends(require_jwt_user)):
 # Parameterized SQL prevents SQL Injection
 row = db.execute("SELECT id, owner_id, title, body FROM notes WHERE id = ?", (note_id,)).fetchone()
 if not row:
 raise HTTPException(status_code=404, detail="Note not found")
 # Strict Object-Level Authorization prevents IDOR (OWASP #1)
 if row["owner_id"] != current_user.id:
 raise HTTPException(status_code=403, detail="Forbidden: cannot read another user's note")
 return dict(row)`
 },
 {
 title: "tests/test_security.py — Automated Security Regression Suite",
 track: "Phase 0B + Track 1",
 code: `def test_idor_blocked_between_users(client, alice_token, bob_token):
 created = client.post("/notes", json={"title": "Secret", "body": "My tax PIN"}, headers=alice_token)
 note_id = created.json()["id"]
 # Negative AuthZ test: Bob MUST get 403 when requesting Alice's note!
 attack = client.get(f"/notes/{note_id}", headers=bob_token)
 assert attack.status_code == 403

def test_sqli_payload_treated_as_literal_text(client, alice_token):
 r = client.get("/notes/search", params={"q": "' OR '1'='1"}, headers=alice_token)
 assert r.status_code == 200
 assert r.json() == []`
 },
 {
 title: ".github/workflows/security-gate.yml — Unified CI Security Gate",
 track: "Track 2 · Secure SDLC",
 code: `steps:
 - uses: actions/checkout@v4
 - name: 1. Secrets Gate (Gitleaks)
 uses: gitleaks/gitleaks-action@v2
 - name: 2. Python SAST Gate (Bandit)
 run: bandit -r app/ -ll
 - name: 3. Dependency CVE Gate (pip-audit)
 run: pip-audit -r requirements.txt
 - name: 4. Terraform IaC Gate (Checkov)
 run: checkov -d infra/ --compact
 - name: 5. Security Regression Suite (Pytest)
 run: pytest -v`
 },
 {
 title: "infra/main.tf — Hardened Cloud Infrastructure Blueprint",
 track: "Track 4 · Cloud Sec",
 code: `# Every resource passes Checkov:
# S3/GCS bucket with Public Access Block + KMS SSE encryption + Versioning
# PostgreSQL RDS in private subnet, storage_encrypted = true, publicly_accessible = false
# Security Group allowing TCP 5432 ONLY from app_sg (zero 0.0.0.0/0 SSH/DB rules)
# CloudTrail / Audit Log sink enabled with 365-day retention`
 },
 {
 title: "SECURITY_COMPLIANCE.md — STRIDE + Risk Register + SOC 2 Mapping",
 track: "Track 1 + Track 3 GRC",
 code: `# Security & Compliance Dossier — Secure Notes SaaS
## 1. STRIDE Threat Model (Login + Notes CRUD)
## 2. SaaS Risk Register (5 Scored Risks: Asset, Threat, L×I Score, Treatment, Owner)
## 3. Framework Control Matrix (6 Repo Controls -> NIST CSF 2.0, SOC 2 TSC & ISO 27001)
## 4. How to Run Automated Audit Evidence Script: \`python3 scripts/audit_evidence.py\``
 }
 ];

 function showCapFile(idx, btn) {
 document.querySelectorAll("#cap-tree-tabs .tab-btn").forEach(b => b.classList.remove("active"));
 if (btn) btn.classList.add("active");
 const f = CAP_FILES[idx];
 window.setLessonHtml(document.getElementById("cap-file-viewer"), `
 <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;"><strong class="outfit" style="font-size:16px;">${f.title}</strong>
 <span class="badge badge-emerald">${f.track}</span>
 </div>
 <div class="code-wrap" style="margin:0;"><div class="code-header"><span>BLUEPRINT PREVIEW</span><button class="copy-btn" data-onclick="copyCode" data-onclick-args='["__THIS__"]'>Copy</button></div>
 <pre class="code-body">${f.code}</pre>
 </div>
 `);
 }

 initAcademyPage("capstone");
 showCapFile(0);
