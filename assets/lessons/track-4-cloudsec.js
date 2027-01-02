/* Extracted lesson script for track-4-cloudsec.html (strict CSP) */
const TF_BUGS = [
 {
 check: "FAILED: CKV_AWS_20 & CKV_AWS_53–56 (Public Storage Bucket)",
 why: "Setting `acl = \"public-read\"` without a Public Access Block exposes customer uploads & backups to automated internet scanners within minutes!",
 bad: `resource "aws_s3_bucket" "notes_uploads" {
 bucket = "secure-notes-user-files"
 acl = "public-read" # World-readable!
}`,
 good: `resource "aws_s3_bucket" "notes_uploads" {
 bucket = "secure-notes-user-files"
}
resource "aws_s3_bucket_public_access_block" "notes_block" {
 bucket = aws_s3_bucket.notes_uploads.id
 block_public_acls = true
 block_public_policy = true
 ignore_public_acls = true
 restrict_public_buckets = true
}`
 },
 {
 check: "FAILED: CKV_AWS_62 & CKV_AWS_63 (Wildcard Admin IAM Policy)",
 why: "If the Notes API suffers an SSRF or RCE bug, `Action = \"*\"` on `Resource = \"*\"` hands the attacker full AWS Account takeover!",
 bad: `Statement = [{
 Effect = "Allow"
 Action = "*" # Full Admin!
 Resource = "*"
}]`,
 good: `Statement = [{
 Effect = "Allow"
 Action = ["s3:GetObject", "s3:PutObject"] # Exact actions only
 Resource = "\${aws_s3_bucket.notes_uploads.arn}/*"
}]`
 },
 {
 check: "FAILED: CKV_AWS_16 & CKV_AWS_17 (Unencrypted & Publicly Accessible DB)",
 why: "Databases storing user notes must encrypt disks/snapshots at rest with KMS and NEVER sit on a public IP (`publicly_accessible = false`).",
 bad: `resource "aws_db_instance" "notes_db" {
 engine = "postgres"
 storage_encrypted = false # Unencrypted disk!
 publicly_accessible = true # Public IP assigned!
}`,
 good: `resource "aws_db_instance" "notes_db" {
 engine = "postgres"
 storage_encrypted = true # Encrypted at rest
 kms_key_id = aws_kms_key.db_key.arn # Customer-managed KMS key
 publicly_accessible = false # Private subnet only
}`
 },
 {
 check: "FAILED: CKV_AWS_24 (Port 22 SSH Open to 0.0.0.0/0)",
 why: "Exposing management ports (`22` SSH / `3389` RDP) to `0.0.0.0/0` invites global credential stuffing & SSH exploit bots. Use SSM Session Manager / IAP tunnel instead!",
 bad: `ingress {
 from_port = 22
 to_port = 22
 protocol = "tcp"
 cidr_blocks = ["0.0.0.0/0"] # Open to the world!
}`,
 good: `# Remove Port 22 ingress completely (use AWS SSM / GCP IAP zero-trust tunnel)
# Only allow HTTPS 443 from Load Balancer Security Group:
ingress {
 from_port = 443
 to_port = 443
 protocol = "tcp"
 security_groups = [aws_security_group.alb_sg.id]
}`
 }
 ];

 function showTfBug(idx, btn) {
 document.querySelectorAll(".playground-box .tab-btn").forEach(b => b.classList.remove("active"));
 if (btn) btn.classList.add("active");
 const b = TF_BUGS[idx];
 window.setLessonHtml(document.getElementById("tf-audit-viewer"), `
 <span class="badge badge-rose" style="margin-bottom:8px;">${b.check}</span>
 <p style="font-size:14px;color:var(--text-secondary);margin-bottom:12px;">${b.why}</p>
 <div class="grid-2"><div class="code-wrap" style="margin:0;border-color:var(--g-red);"><div class="code-header"><span style="color:var(--rose)">MISCONFIGURED TERRAFORM (main.tf)</span></div>
 <pre class="code-body">${b.bad}</pre>
 </div>
 <div class="code-wrap" style="margin:0;border-color:var(--g-green);"><div class="code-header"><span style="color:var(--emerald)">REMEDIATED TERRAFORM (CHECKOV PASS)</span></div>
 <pre class="code-body">${b.good}</pre>
 </div>
 </div>
 `);
 }

 initAcademyPage("track-4");
 showTfBug(0);
