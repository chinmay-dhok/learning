/* Extracted lesson script for phase-0b-coding-testing.html (strict CSP) */
const API_CASES = {
 ok_200: {
 req: `GET /users/101 HTTP/1.1\nX-API-Key: local-lab-token-2026\n\n# Pytest Check:\nassert resp.status_code == 200`,
 status: "200 OK · TEST PASSED ",
 badge: "badge-emerald",
 hops: ["emerald", "emerald", "emerald", "emerald"],
 resp: `{\n "id": 101,\n "name": "Alice",\n "role": "security-learner"\n}`
 },
 missing_404: {
 req: `GET /users/999 HTTP/1.1\nX-API-Key: local-lab-token-2026\n\n# Pytest Check:\nassert resp.status_code == 404`,
 status: "404 Not Found · TEST PASSED ",
 badge: "badge-amber",
 hops: ["emerald", "emerald", "emerald", "amber"],
 resp: `{\n "detail": "User not found"\n}`
 },
 bad_400: {
 req: `GET /users/DROP_TABLE HTTP/1.1\nX-API-Key: local-lab-token-2026\n\n# Negative Security Test:\nassert resp.status_code == 400`,
 status: "400 Bad Request · BLOCKED SAFELY ",
 badge: "badge-cyan",
 hops: ["emerald", "emerald", "rose", "muted"],
 resp: `{\n "detail": "Malformed user ID"\n}\n// Blocked at Hop 3 BEFORE touching database!`
 },
 unauth_401: {
 req: `GET /users/101 HTTP/1.1\n(No X-API-Key Header Sent!)\n\n# Negative Auth Test:\nassert resp.status_code == 401`,
 status: "401 Unauthorized · BLOCKED AT GATE ",
 badge: "badge-rose",
 hops: ["emerald", "rose", "muted", "muted"],
 resp: `{\n "detail": "Unauthorized"\n}\n// Blocked immediately at Hop 2 Auth Guard!`
 }
 };

 function previewApiCase() {
 const c = API_CASES[document.getElementById("p0b-scenario").value];
 document.getElementById("p0b-req-box").textContent = c.req;
 for (let i = 1; i <= 4; i++) {
 document.getElementById("p0b-h" + i).style.borderColor = "var(--border)";
 }
 }

 function executeApiCase() {
 const c = API_CASES[document.getElementById("p0b-scenario").value];
 const colorMap = {
 emerald: "var(--emerald)",
 rose: "var(--rose)",
 amber: "var(--amber)",
 muted: "var(--border)"
 };
 c.hops.forEach((col, i) => {
 setTimeout(() => {
 document.getElementById("p0b-h" + (i + 1)).style.borderColor = colorMap[col];
 }, i * 140);
 });
 setTimeout(() => {
 const b = document.getElementById("p0b-status-badge");
 b.className = "badge " + c.badge;
 b.textContent = c.status;
 document.getElementById("p0b-resp-box").textContent = c.resp;
 }, 560);
 }

 initAcademyPage("phase-0b");
 previewApiCase();
