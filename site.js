{
const S = window.SITE || {};
const links = [["linkedin", "LinkedIn"], ["instagram", "Instagram"], ["facebook", "Facebook"], ["x", "X"], ["github", "GitHub"]];
for (const box of document.querySelectorAll(".social"))
  for (const [k, label] of links) if (S[k]) {
    const a = document.createElement("a"); a.href = S[k]; a.textContent = label; a.target = "_blank"; a.rel = "me noopener"; box.append(a);
  }
const f = document.getElementById("contact-form");
// Until a Web3Forms key is set in config.js, visitors see the links instead of a form that can't send.
if (f && !S.web3formsKey) {
  f.hidden = true; f.style.display = "none";
  const intro = document.querySelector("#contact p");
  if (intro) intro.textContent = "About engineering, leading teams, or an idea you want to talk through. LinkedIn is the best place to reach me.";
}
if (f) f.addEventListener("submit", async e => {
  e.preventDefault();
  const out = document.getElementById("status"), b = f.querySelector("button");
  b.disabled = true; out.textContent = "Sending your message.";
  try {
    const data = Object.fromEntries(new FormData(f));
    data.access_key = S.web3formsKey; data.subject = "Website message from " + data.name;
    const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
    const j = await r.json(); if (!r.ok || !j.success) throw 0;
    f.reset(); out.textContent = "Message sent. I’ll reply by email.";
  } catch { out.textContent = "The message didn’t go through. Your text is still here, so check your connection and send it again."; }
  b.disabled = false;
});
}
