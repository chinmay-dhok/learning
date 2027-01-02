/* Extracted lesson script for phase-0a-git-github.html (strict CSP) */
const GIT_STEPS = [
 {
 status: "Branch: feat/config (Clean)",
 badge: "badge-cyan",
 why: "Always create a feature branch off <code>main</code> before writing code so changes can be reviewed in a Pull Request.",
 term: `$ git init && git switch -c feat/config
Switched to a new branch 'feat/config'

$ git status
On branch feat/config
nothing to commit, working tree clean`
 },
 {
 status: " DANGER: .env Secret Staged!",
 badge: "badge-rose",
 why: "Running <code>git add .</code> blindly swept <code>.env</code> into the Staging Area! Always run <code>git status</code> before <code>git commit</code>.",
 term: `$ git add .
$ git status
Changes to be committed:
 new file: .env <-- CONTAINS FAKE_API_TOKEN!
 new file: app.py`
 },
 {
 status: " Rescued via git restore --staged + .gitignore",
 badge: "badge-emerald",
 why: "<code>git restore --staged .env</code> pulls <code>.env</code> out of the staging box while keeping it intact on disk for local testing, and <code>.gitignore</code> blinds Git to <code>.env</code> permanently.",
 term: `$ git restore --staged .env
$ echo ".env" >> .gitignore
$ git add .gitignore app.py
$ git status
Changes to be committed:
 new file: .gitignore
 new file: app.py <-- .env is completely ignored!`
 },
 {
 status: " Code Review Instinct: git diff --staged",
 badge: "badge-amber",
 why: "Inspecting <code>git diff --staged</code> before every commit verifies zero hardcoded tokens, debug <code>print()</code> leaks, or unintended edits.",
 term: `$ git diff --staged
diff --git a/.gitignore b/.gitignore
+++ b/.gitignore
@@ -0,0 +1 @@
+.env
diff --git a/app.py b/app.py
+++ b/app.py
@@ -0,0 +1,3 @@
+import os
+API_KEY = os.getenv("STRIPE_API_KEY") # Safe: loaded from env, not hardcoded!`
 },
 {
 status: " PR Opened → GitHub Actions Gate Passed!",
 badge: "badge-purple",
 why: "When you push <code>feat/config</code> and open a Pull Request, <code>.github/workflows/ci.yml</code> runs automatically. With Branch Protection ON, nobody can merge if the secret check fails!",
 term: `GitHub Pull Request #1: feat/config → main
 CI / verify-hygiene (ubuntu-latest) — Passed in 8s
 Secret file hygiene passed!
 1 Approving Review required (SOC 2 Change Mgmt Audit Trail Ready)`
 }
 ];

 function showGitStep(i, btn) {
 document.querySelectorAll(".playground-box .tab-btn").forEach(b => b.classList.remove("active"));
 if (btn) btn.classList.add("active");
 const s = GIT_STEPS[i];
 window.setLessonHtml(document.getElementById("git-sim-output"), `
 <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><span class="badge ${s.badge}">${s.status}</span>
 </div>
 <p style="color:var(--text-secondary);font-size:14px;margin-bottom:10px;">${s.why}</p>
 <div class="code-wrap" style="margin:0;"><div class="code-header"><span>TERMINAL OUTPUT</span></div>
 <pre class="code-body">${s.term}</pre>
 </div>
 `);
 }

 initAcademyPage("phase-0a");
 showGitStep(0);
