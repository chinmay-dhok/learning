/* Extracted lesson script for course-2-risk-compliance-governance.html (strict CSP) */
function showC2Exemplar(idx, btn) {
    document.querySelectorAll("#c2-ex-tabs .tab-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    const panel = document.getElementById("c2-ex-panel");

    if (idx === 0) {
      window.setLessonHtml(panel, `
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:12px;">
          <strong>Analyst Rule:</strong> Always sort ineffective compliance controls from <strong>Highest Severity to Lowest</strong> so engineering fixes active takeover vectors first:
        </p>
        <div class="table-wrap" style="margin:0;">
          <table>
            <thead>
              <tr><th>NIST 800-53 ID</th><th>Severity</th><th>Audit Gap Identified</th><th>Cloud Engineering Remediation</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><code>IA-2</code> (Identification &amp; Auth)</td>
                <td><span class="badge badge-rose">Critical</span></td>
                <td>Privileged cloud admins logging in with single-factor passwords only.</td>
                <td>Enforce phishing-resistant FIDO2/TOTP MFA across 100% of human identities in SSO/IdP immediately.</td>
              </tr>
              <tr>
                <td><code>AC-6</code> (Least Privilege)</td>
                <td><span class="badge badge-rose">High</span></td>
                <td>Developers granted broad basic <code>Editor</code> / <code>Owner</code> roles in production.</td>
                <td>Replace basic roles with scoped predefined roles + JIT Privileged Access Manager (PAM) elevation.</td>
              </tr>
              <tr>
                <td><code>SC-7</code> (Boundary Protection)</td>
                <td><span class="badge badge-amber">High</span></td>
                <td>VPC firewall permits unrestricted inbound traffic between untrusted DMZ and DB subnet.</td>
                <td>Enforce deny-by-default VPC firewall rules scoped by Service Account tags + Cloud WAF at edge.</td>
              </tr>
              <tr>
                <td><code>CA-3</code> (System Interconnections)</td>
                <td><span class="badge badge-cyan">Medium</span></td>
                <td>Unapproved third-party partner API connected without formal interconnection security agreement.</td>
                <td>Document ISA/DPA contract, restrict partner calls via API Gateway mTLS, and set annual review cadence.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `);
    } else {
      window.setLessonHtml(panel, `
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:12px;">
          <strong>Analyst Rule:</strong> When auditing a stale corporate Risk Management Policy against NIST SP 800-53 (<code>RA-1</code>, <code>RA-3</code>, <code>RA-5</code>, <code>PM-9</code>), look for missing cadences, undefined owners, or missing vulnerability scanning SLAs:
        </p>
        <div class="grid-2">
          <div class="card" style="background:var(--bg);">
            <span class="badge badge-rose" style="margin-bottom:6px;">Weak / Non-Compliant Policy Text</span>
            <ul>
              <li><em>"Risk assessments shall be conducted periodically as needed."</em> (Vague—fails audit!)</li>
              <li><em>"Vulnerabilities will be patched when engineering bandwidth allows."</em> (No SLA!)</li>
              <li><em>"IT owns all business risk acceptance decisions."</em> (Wrong—executive risk owners must sign off!)</li>
            </ul>
          </div>
          <div class="card" style="background:var(--bg);">
            <span class="badge badge-emerald" style="margin-bottom:6px;">NIST 800-53 Compliant Policy Update</span>
            <ul>
              <li><em>"Formal risk assessments (RA-3) are executed <strong>at least annually</strong> and upon any major architectural change."</em></li>
              <li><em>"Continuous automated vulnerability scans (RA-5) require remediation within <strong>15 days for Critical</strong> and <strong>30 days for High</strong> CVEs."</em></li>
              <li><em>"Risk Acceptance requires written sign-off from VP/CISO leadership with a 90-day expiration review."</em></li>
            </ul>
          </div>
        </div>
      `);
    }
  }

  initAcademyPage("course-2");
  showC2Exemplar(0);
