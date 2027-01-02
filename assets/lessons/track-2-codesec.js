/* Extracted lesson script for track-2-codesec.html (strict CSP) */
const FINDINGS = [
 {
 tool: "Bandit B602 · High Severity",
 file: "app/diagnostics.py:19",
 snippet: `@app.get("/ping")\ndef ping_host(host: str):\n return subprocess.check_output(f"ping -c 1 {host}", shell=True)`,
 correct: "tp",
 explain: " TRUE POSITIVE (Critical OS Command Injection!): Untrusted query param `host` flows directly into `shell=True`. Passing `8.8.8.8; cat /etc/passwd` runs arbitrary shell commands! Fix: pass a list `['ping', '-c', '1', host]` with `shell=False` + strict IP/hostname validation."
 },
 {
 tool: "Gitleaks · Generic API Key Rule",
 file: "tests/test_auth.py:8",
 snippet: `MOCK_JWT_SECRET = "unit-test-dummy-key-do-not-use-in-prod-0000"`,
 correct: "fp",
 explain: " FALSE POSITIVE: Located inside `tests/test_auth.py` purely for offline unit tests—never used in production or valid against any live service. Add `# gitleaks:allow` or scope `.gitleaks.toml` allowlists for `tests/` fixtures while keeping real prod secret checks active!"
 },
 {
 tool: "Semgrep · python.sqlalchemy.raw-query",
 file: "app/reports.py:42",
 snippet: `SORT_COLUMNS = {"created_at": "created_at", "title": "title"}\ncol = SORT_COLUMNS.get(user_sort, "created_at")\ndb.execute(f"SELECT id, title FROM notes ORDER BY {col} DESC")`,
 correct: "fp",
 explain: " FALSE POSITIVE (Mitigated via Strict Allowlist): Even though an f-string is used (because SQL column names in `ORDER BY` cannot use `?` bind params), `col` can ONLY ever equal `'created_at'` or `'title'` from the hardcoded `SORT_COLUMNS` dictionary—attacker input never touches SQL!"
 },
 {
 tool: "Bandit B307 · Use of insecure eval()",
 file: "app/calculator.py:14",
 snippet: `@app.post("/calc")\ndef calculate(expr: str):\n return {"result": eval(expr)}`,
 correct: "tp",
 explain: " TRUE POSITIVE (Critical Remote Code Execution!): Calling Python `eval()` on user input allows `__import__('os').system('whoami')`! Fix: parse numbers safely or use `ast.literal_eval()` / a dedicated math parser."
 },
 {
 tool: "pip-audit · CVE-2023-45803 (urllib3)",
 file: "requirements.txt (urllib3==1.26.15)",
 snippet: `urllib3==1.26.15 -> Known vulnerability: Authorization header leak on cross-origin redirect`,
 correct: "tp",
 explain: " TRUE POSITIVE (Actionable Dependency Upgrade): `urllib3` is shipped in production `requirements.txt` and Upgrading to `urllib3>=2.0.7` (or `1.26.18`) is a clean, non-breaking 1-line patch that keeps your SCA gate green."
 }
 ];

 let curFinding = 0;

 function loadFinding(idx, btn) {
 curFinding = idx;
 document.querySelectorAll("#triage-tabs .tab-btn").forEach(b => b.classList.remove("active"));
 if (btn) btn.classList.add("active");
 const f = FINDINGS[idx];
 window.setLessonHtml(document.getElementById("triage-panel"), `
 <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;"><span class="badge badge-amber">${f.tool}</span>
 <code class="mono" style="font-size:12px;">${f.file}</code>
 </div>
 <div class="code-wrap"><div class="code-header"><span>FLAGGED CODE / LOCKFILE SNIPPET</span></div>
 <pre class="code-body">${f.snippet}</pre>
 </div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;"><button class="action-btn" style="border-color:var(--rose);color:var(--rose)" data-onclick="gradeFinding" data-onclick-args='["tp"]'>Classify: True Positive (Fix Required)</button>
 <button class="action-btn" style="border-color:var(--cyan);color:var(--cyan)" data-onclick="gradeFinding" data-onclick-args='["fp"]'>Classify: False Positive (Safe / Test Fixture)</button>
 </div>
 <div id="triage-verdict" style="margin-top:12px;"></div>
 `);
 }

 function gradeFinding(choice) {
 const f = FINDINGS[curFinding];
 const right = choice === f.correct;
 window.setLessonHtml(document.getElementById("triage-verdict"), `
 <div class="${right ? 'tip-box' : 'warn-box'}" style="margin:0;"><strong>${right ? 'Correct assessment:' : 'Review reachability:'}</strong><br/>
 ${f.explain}
 </div>
 `);
 }

 initAcademyPage("track-2");
 loadFinding(0);
