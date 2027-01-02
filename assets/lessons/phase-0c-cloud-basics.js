/* Extracted lesson script for phase-0c-cloud-basics.html (strict CSP) */
const CLOUD_POLICIES = [
 {
 verdict: " SAFE: Scoped Least-Privilege Reader",
 badge: "badge-emerald",
 code: `{
 "Version": "2012-10-17",
 "Statement": [{
 "Effect": "Allow",
 "Action": ["s3:GetObject", "s3:ListBucket"],
 "Resource": [
 "arn:aws:s3:::acme-app-invoices-prod",
 "arn:aws:s3:::acme-app-invoices-prod/*"
 ]
 }]
}`,
 analysis: "Why it's safe: Grants ONLY read (`GetObject`, `ListBucket`)—cannot `DeleteObject` or `PutBucketPolicy`—and scopes `Resource` strictly to one named bucket instead of `*`."
 },
 {
 verdict: " CRITICAL RISK: Wildcard Admin & Bucket Destruction",
 badge: "badge-rose",
 code: `{
 "Version": "2012-10-17",
 "Statement": [{
 "Effect": "Allow",
 "Action": "s3:*",
 "Resource": "*"
 }]
}`,
 analysis: "Why it's dangerous: `s3:*` on `Resource: *` lets a compromised app delete EVERY bucket in the entire AWS account (`s3:DeleteBucket`) or make private customer backups public (`s3:PutBucketAcl`)!"
 },
 {
 verdict: " CRITICAL NETWORK RISK: Database & SSH Open to Entire Internet",
 badge: "badge-rose",
 code: `# Security Group: sg-prod-database
Inbound Rule 1: TCP Port 443 (HTTPS) <- Source: 0.0.0.0/0 (OK on public Load Balancer)
Inbound Rule 2: TCP Port 22 (SSH) <- Source: 0.0.0.0/0 ( Bots brute-force in 60 seconds!)
Inbound Rule 3: TCP Port 5432 (PgSQL) <- Source: 0.0.0.0/0 ( DB exposed directly to internet!)`,
 analysis: "How to harden it: Move PostgreSQL (`5432`) into a Private Subnet and restrict Inbound Source strictly to the Web App's Security Group (`sg-web-app`) or `10.0.1.0/24`—never `0.0.0.0/0`!"
 }
 ];

 function showCloudPolicy(idx, btn) {
 document.querySelectorAll(".playground-box .tab-btn").forEach(b => b.classList.remove("active"));
 if (btn) btn.classList.add("active");
 const p = CLOUD_POLICIES[idx];
 window.setLessonHtml(document.getElementById("cloud-policy-viewer"), `
 <span class="badge ${p.badge}" style="margin-bottom:10px;">${p.verdict}</span>
 <div class="code-wrap"><div class="code-header"><span>CLOUD POLICY / NETWORK SPEC</span></div>
 <pre class="code-body">${p.code}</pre>
 </div>
 <p style="font-size:14px;color:var(--text-secondary);margin-top:10px;"><strong>Security Audit Takeaway:</strong> ${p.analysis}</p>
 `);
 }

 initAcademyPage("phase-0c");
 showCloudPolicy(0);
