/* Extracted lesson script for course-4-secops-incident-recovery.html (strict CSP) */
function showHuntTab(idx, btn) {
    document.querySelectorAll("#c4-hunt-tabs .tab-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    const panel = document.getElementById("c4-hunt-panel");

    if (idx === 0) {
      window.setLessonHtml(panel, `
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:10px;">
          This YARA-L 2.0 rule correlates <strong>&gt;= 5 failed logins followed by a successful login from the same external IP within 10 minutes</strong>:
        </p>
        <div class="code-wrap" style="margin:0;">
          <div class="code-header"><span>brute_force_then_success.yaral</span><button class="copy-btn" data-onclick="copyCode" data-onclick-args='["__THIS__"]'>Copy</button></div>
          <pre class="code-body">rule cloud_brute_force_followed_by_login {
  meta:
    author = "SecOps Detection Engineering"
    severity = "HIGH"

  events:
    $fail.metadata.event_type = "USER_LOGIN"
    $fail.security_result.action = "BLOCK"
    $fail.principal.ip = $src_ip
    $src_ip != ""                         // Filter empty IP values!

    $win.metadata.event_type = "USER_LOGIN"
    $win.security_result.action = "ALLOW"
    $win.principal.ip = $src_ip
    $win.metadata.event_timestamp.seconds &gt; $fail.metadata.event_timestamp.seconds

  match:
    $src_ip over 10m

  condition:
    #fail &gt;= 5 and #win &gt;= 1
}</pre>
        </div>
      `);
    } else if (idx === 1) {
      window.setLessonHtml(panel, `
        <div class="warn-box" style="margin:0;">
          <strong>Critical YARA-L v2.0 Best Practice — Filter Out Empty / Zero Default Values!</strong><br/>
          In UDM event logs, omitted string fields default to <code>""</code> (empty string) and omitted integers default to <code>0</code>.<br/>
          If you write <code>$e1.principal.ip = $e2.principal.ip</code> WITHOUT adding <code>$e1.principal.ip != ""</code>, two completely unrelated events that both lack an IP address will both equal <code>"" == ""</code> and trigger massive False Positive alert storms!
        </div>
      `);
    } else {
      window.setLessonHtml(panel, `
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:10px;">
          <strong>Worked Activity Exemplar — Incident Event Timeline (UTC Normalized!):</strong> Always normalize every log source to UTC and record exact Event + Source + Action:
        </p>
        <div class="table-wrap" style="margin:0;">
          <table>
            <thead><tr><th>Timestamp (UTC)</th><th>Log Source</th><th>Observed Event &amp; Kill Chain Stage</th></tr></thead>
            <tbody>
              <tr><td class="mono">2026-11-14 02:11:04Z</td><td>WAF / Load Balancer</td><td><strong>Recon &amp; Exploitation:</strong> 420 requests probing <code>/api/fetch?url=http://169.254.169.254/...</code> from <code>198.51.100.44</code>.</td></tr>
              <tr><td class="mono">2026-11-14 02:12:19Z</td><td>Policy Denied Audit Log</td><td><strong>Lateral Probe:</strong> Stolen VM service account token attempted <code>storage.buckets.delete</code> (Blocked by Least Privilege!).</td></tr>
              <tr><td class="mono">2026-11-14 02:13:02Z</td><td>Data Access Audit Log</td><td><strong>Objective Attempt:</strong> Service account listed objects in <code>staging-invoices</code> bucket from external IP (Alert fired!).</td></tr>
              <tr><td class="mono">2026-11-14 02:14:10Z</td><td>SOAR Playbook</td><td><strong>Containment:</strong> SOAR disabled service account token, snapshotted VM disk with write-block hash, and paged on-call analyst.</td></tr>
            </tbody>
          </table>
        </div>
      `);
    }
  }

  initAcademyPage("course-4");
  showHuntTab(0);
