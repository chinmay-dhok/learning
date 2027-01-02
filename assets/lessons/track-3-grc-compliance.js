/* Extracted lesson script for track-3-grc-compliance.html (strict CSP) */
const LIKE_NAMES = ["", "1 (Rare)", "2 (Unlikely)", "3 (Possible)", "4 (Likely)", "5 (Almost Certain)"];
 const IMP_NAMES = ["", "1 (Negligible)", "2 (Minor)", "3 (Moderate)", "4 (Major)", "5 (Catastrophic)"];

 function calcRiskScore() {
 const l = +document.getElementById("rng-like").value;
 const i = +document.getElementById("rng-imp").value;
 document.getElementById("lbl-like").textContent = LIKE_NAMES[l];
 document.getElementById("lbl-imp").textContent = IMP_NAMES[i];
 const score = l * i;
 let tier = "LOW RISK", badge = "badge-emerald", sla = "Monitor in quarterly review or formally Accept.";
 if (score >= 16) { tier = "CRITICAL RISK"; badge = "badge-rose"; sla = "Mitigate immediately (SLA: 7–14 days) — escalate to CISO/VP Eng!"; }
 else if (score >= 10) { tier = "HIGH RISK"; badge = "badge-amber"; sla = "Mitigate in current sprint (SLA: 30 days) + add compensating detective alert."; }
 else if (score >= 5) { tier = "MEDIUM RISK"; badge = "badge-cyan"; sla = "Schedule remediation within 60–90 days."; }

 window.setLessonHtml(document.getElementById("risk-score-card"), `
 <span class="badge ${badge}" style="margin-bottom:6px;">${tier}</span>
 <div class="outfit" style="font-size:34px;font-weight:800;margin:4px 0;">Score: ${score} / 25</div>
 <p style="font-size:13px;color:var(--text-secondary);">${sla}</p>
 `);
 }

 const GRC_ROWS = [
 { cat: "change", domain: "Change Mgmt", ctrl: "GitHub Branch Protection + 1 PR Review + CI Gate", fw: "NIST PR.PS-04 · SOC 2 CC8.1 · ISO A.8.32", proof: "GitHub branch protection API JSON + sample merged PR showing author ≠ approver + green CI run." },
 { cat: "access", domain: "Access Control", ctrl: "Phishing-Resistant MFA + SSO on Prod & GitHub", fw: "NIST PR.AA-01 · SOC 2 CC6.1 · ISO A.8.5", proof: "IAM / Google Workspace user CSV/JSON export showing 100% MFA enrollment & zero shared accounts." },
 { cat: "access", domain: "Least Privilege", ctrl: "Quarterly User Access Review + Key Rotation <= 90d", fw: "NIST PR.AA-05 · SOC 2 CC6.2 · ISO A.5.18", proof: "Signed quarterly access review ticket + IAM credential report showing zero unused admin keys." },
 { cat: "vuln", domain: "Vulnerability Mgmt", ctrl: "Automated SAST (Bandit/Semgrep) + SCA (pip-audit)", fw: "NIST ID.RA-01 · SOC 2 CC7.1 · ISO A.8.8", proof: "CI security scan artifact + Jira/GitHub remediation ticket closed within Critical/High SLA." },
 { cat: "ops", domain: "Logging & SIEM", ctrl: "Centralized Immutable Cloud Audit Logs (365d)", fw: "NIST DE.CM-01 · SOC 2 CC7.2 · ISO A.8.15", proof: "CloudTrail / GCP Audit Log sink config JSON + bucket retention lock + active alert rule test." },
 { cat: "ops", domain: "Resilience / BCDR", ctrl: "Encrypted Automated DB Backups + Annual Restore Drill", fw: "NIST RC.RP-01 · SOC 2 A1.2 · ISO A.8.13", proof: "KMS encryption config + timestamped BCP/DR restoration test report measuring RTO & RPO." }
 ];

 function filterGrcTable(cat, btn) {
 document.querySelectorAll("#grc-filter-bar .tab-btn").forEach(b => b.classList.remove("active"));
 if (btn) btn.classList.add("active");
 const rows = GRC_ROWS.filter(r => cat === "all" || r.cat === cat);
 const tbody = document.getElementById("grc-map-tbody");
 if (!tbody) return;
 tbody.replaceChildren(...rows.map((r) => {
   const tr = document.createElement("tr");
   const td1 = document.createElement("td");
   const badge = document.createElement("span");
   badge.className = "badge badge-cyan";
   badge.textContent = r.domain;
   td1.appendChild(badge);
   const td2 = document.createElement("td");
   const strong = document.createElement("strong");
   strong.textContent = r.ctrl;
   td2.appendChild(strong);
   const td3 = document.createElement("td");
   td3.className = "mono";
   td3.style.fontSize = "12px";
   td3.textContent = r.fw;
   const td4 = document.createElement("td");
   td4.textContent = r.proof;
   tr.append(td1, td2, td3, td4);
   return tr;
 }));
 }

 initAcademyPage("track-3");
 calcRiskScore();
 filterGrcTable("all");
