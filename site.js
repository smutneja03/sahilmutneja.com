{
const S = window.SITE || {};
const links = [["linkedin", "LinkedIn"], ["instagram", "Instagram"], ["facebook", "Facebook"], ["x", "X"], ["github", "GitHub"]];
for (const box of document.querySelectorAll(".social"))
  for (const [k, label] of links) if (S[k]) {
    const a = document.createElement("a"); a.href = S[k]; a.textContent = label; a.rel = "me noopener"; box.append(a);
  }
const f = document.getElementById("contact-form");
if (f) f.addEventListener("submit", async e => {
  e.preventDefault();
  const out = document.getElementById("status"), b = f.querySelector("button");
  if (!S.web3formsKey) { out.textContent = "This form isn't connected yet. Add the Web3Forms key in config.js, then try again."; return; }
  b.disabled = true; out.textContent = "Sending your message.";
  try {
    const data = Object.fromEntries(new FormData(f));
    data.access_key = S.web3formsKey; data.subject = "Website message from " + data.name;
    const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
    const j = await r.json(); if (!r.ok || !j.success) throw 0;
    f.reset(); out.textContent = "Message sent. I'll reply by email.";
  } catch { out.textContent = "The message didn't go through. Your text is still here, so check your connection and send it again."; }
  b.disabled = false;
});
}
