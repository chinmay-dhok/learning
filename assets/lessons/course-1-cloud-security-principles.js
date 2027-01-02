/* Extracted lesson script for course-1-cloud-security-principles.html (strict CSP) */
const INFRA_LAYERS = [
    {
      badge: "Layer 1 · Physical & Hardware Root of Trust",
      title: "Biometric Data Centers & Custom Hardware Identity",
      points: [
        "Physical data center perimeters enforce multi-layer access: vehicle barriers, thermal cameras, metal detectors, and biometric iris/fingerprint authentication—less than 1% of CSP employees ever step onto a server floor.",
        "Every server motherboard includes a custom hardware security chip (such as Titan / Nitro TPM) that cryptographically verifies BIOS, bootloader, and kernel signatures at boot.",
        "Automated health & integrity telemetry continuously validates server state and decommissions failed drives (which are crushed and shredded on-site before disposal)."
      ]
    },
    {
      badge: "Layer 2 · Secure Service Deployment (Multi-Tenant Zero Trust)",
      title: "Zero-Trust Isolation Across Shared Cloud Hardware",
      points: [
        "Zero Trust assumes NO implicit trust based on internal network location—every human, device, and microservice must cryptographically authenticate and authorize every call.",
        "In multi-tenant public cloud, Tenant A and Tenant B may run VMs on the same physical host, yet hardware memory encryption and hardened hypervisors strictly isolate workloads so tenants can never read each other's memory.",
        "All inter-service RPC calls use mutual TLS (mTLS) cryptographic identities, encrypting credentials in non-human-readable tokens."
      ]
    },
    {
      badge: "Layer 3 · Secure Data Storage & Scheduled Deletion",
      title: "Default Encryption at Rest + Safe Deletion Lifecycles",
      points: [
        "All customer data in object buckets, block disks, and managed databases is chunked and encrypted at rest by default (AES-256) before touching physical SSDs.",
        "Safe Scheduled Deletion: Instead of immediately wiping bytes on an accidental `DELETE` click or ransomware script, soft-delete and retention delays mark data for staged purge—giving admins a recovery window to rescue critical datasets!"
      ]
    },
    {
      badge: "Layer 4 · Secure Internet & Backbone Communication",
      title: "Private Global Fiber, IP Isolation & Edge DDoS Shield",
      points: [
        "Internal cloud services communicate exclusively over isolated private IP spaces across private fiber backbones rather than traversing the public internet.",
        "Global Anycast edge load balancers terminate TLS close to users and absorb multi-terabit volumetric DDoS attacks automatically."
      ]
    },
    {
      badge: "Layer 5 · Operational Security & Threat Intelligence",
      title: "Verified Code Libraries, Phishing-Resistant MFA & Threat Hunting",
      points: [
        "CSPs mandate verified, XSS/SQLi-safe internal software libraries plus peer code reviews and dedicated offensive red-team testing.",
        "Employees authenticate with hardware FIDO2 security keys on managed, continuously patched endpoints—minimizing insider and credential-phishing risk.",
        "Dedicated Threat Intelligence teams track ransomware, spyware, supply-chain, and watering-hole campaigns to push proactive detections globally."
      ]
    }
  ];

  function showInfraLayer(idx, btn) {
    document.querySelectorAll("#c1-layer-tabs .tab-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    const l = INFRA_LAYERS[idx];
    window.setLessonHtml(document.getElementById("c1-layer-panel"), `
      <span class="badge badge-cyan" style="margin-bottom:8px;">${l.badge}</span>
      <h3 style="font-size:18px;margin-bottom:10px;">${l.title}</h3>
      <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;color:var(--text-body);">
        ${l.points.map(p => `<li>${p}</li>`).join("")}
      </ul>
    `);
  }

  initAcademyPage("course-1");
  showInfraLayer(0);
