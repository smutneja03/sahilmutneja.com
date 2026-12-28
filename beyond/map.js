// The world map: tap a place in the list, or its dot, to fly there. "Whole map" flies back.
{
const svg = document.getElementById("world"), stage = svg.parentNode, back = stage.querySelector(".whole");
const buttons = [...document.querySelectorAll(".list button")], pins = [...svg.querySelectorAll(".pin")];
const W = 1000, H = svg.viewBox.baseVal.height, still = matchMedia("(prefers-reduced-motion: reduce)");
let view, chosen = null, frame;
const ratio = () => svg.clientHeight / svg.clientWidth;
const draw = v => {
  view = v; const h = v[2] * ratio();
  svg.setAttribute("viewBox", `${v[0] - v[2] / 2} ${v[1] - h / 2} ${v[2]} ${h}`);
  svg.style.setProperty("--u", v[2] / svg.clientWidth);
};
const target = () => {
  if (!chosen) return [W / 2, H / 2, W];
  const b = buttons.find(b => b.dataset.k === chosen), s = pins.find(p => p.dataset.k === chosen).style;
  return [parseFloat(s.getPropertyValue("--x")), parseFloat(s.getPropertyValue("--y")), +b.dataset.w];
};
// Smooth zoom and pan along one path (van Wijk and Nuij), so it pulls back before crossing an ocean.
const flight = ([ax, ay, aw], [bx, by, bw]) => {
  const dx = bx - ax, dy = by - ay, d2 = dx * dx + dy * dy, r = 1.3;
  if (d2 < 1e-6) { const S = Math.log(bw / aw) / r; return [Math.abs(S), t => [ax, ay, aw * Math.exp(r * t * S)]]; }
  const d = Math.sqrt(d2), r2 = r * r, b0 = (bw * bw - aw * aw + r2 * r2 * d2) / (2 * aw * r2 * d), b1 = (bw * bw - aw * aw - r2 * r2 * d2) / (2 * bw * r2 * d);
  const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), S = (r1 - r0) / r;
  return [S, t => { const s = t * S, c = Math.cosh(r0), u = aw / (r2 * d) * (c * Math.tanh(r * s + r0) - Math.sinh(r0)); return [ax + u * dx, ay + u * dy, aw * c / Math.cosh(r * s + r0)]; }];
};
const go = k => {
  chosen = k; cancelAnimationFrame(frame);
  stage.classList.toggle("zoom", !!k);
  if (!k && document.activeElement === back) (buttons[0]).focus({ preventScroll: true });
  back.hidden = !k;
  for (const b of buttons) b.setAttribute("aria-pressed", b.dataset.k === k);
  for (const p of pins) p.classList.toggle("sel", p.dataset.k === k);
  const end = target();
  if (still.matches) return draw(end);
  const [S, at] = flight(view, end), ms = Math.min(1500, 450 + S * 260); let t0;
  const step = now => {
    t0 ??= now; const t = Math.min(1, (now - t0) / ms), e = t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
    draw(t < 1 ? at(e) : end); if (t < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
};
for (const b of buttons) b.addEventListener("click", () => {
  go(b.dataset.k === chosen ? null : b.dataset.k);
  // On wide screens the map can be above the fold when a place is picked, so bring it back into view.
  if (stage.getBoundingClientRect().top < 0 && getComputedStyle(stage).position !== "sticky") stage.scrollIntoView({ block: "start" });
});
for (const p of pins) if (!p.classList.contains("home")) p.addEventListener("click", () => go(p.dataset.k === chosen ? null : p.dataset.k));
back.addEventListener("click", () => go(null));
addEventListener("resize", () => { cancelAnimationFrame(frame); draw(target()); });
draw(target());
}
