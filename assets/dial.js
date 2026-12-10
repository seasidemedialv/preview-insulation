/* Home signature: the thermostat dial. Five REAL radios (name=spot) sit on its face; without JS they still work as a
   radio group (still state: knob at rest, lamp off). With JS the knob turns to the chosen word, the lamp lights, the readout
   changes, and ONLY a user choice sets the hero form's service and writes one line into "situation"; nothing is written on load. */
(() => {
  "use strict";
  const dial = document.getElementById("dial");
  if (!dial) return;
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a, parent) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); parent.appendChild(e); return e; };
  const knob = document.getElementById("knob"), ticks = document.getElementById("ticks"), ridges = document.getElementById("ridges");
  const big = document.getElementById("rbig"), sub = document.getElementById("rsub");
  const radios = [...dial.querySelectorAll("input[name=spot]")];
  const form = document.getElementById("forma");
  for (let a = -120; a <= 120; a += 20) {
    const r = a * Math.PI / 180, major = a % 60 === 0, r1 = major ? 124 : 126, r2 = major ? 142 : 134;
    el("line", { x1: 200 + r1 * Math.sin(r), y1: 200 - r1 * Math.cos(r), x2: 200 + r2 * Math.sin(r), y2: 200 - r2 * Math.cos(r), class: "tick" + (major ? "" : " minor") }, ticks);
  }
  for (let i = 0; i < 20; i++) {
    const q = i * 18 * Math.PI / 180;
    el("line", { x1: 200 + 86 * Math.sin(q), y1: 200 - 86 * Math.cos(q), x2: 200 + 94 * Math.sin(q), y2: 200 - 94 * Math.cos(q), class: "ridge" }, ridges);
  }
  let lastAuto = "";
  const apply = (r, user) => {
    const label = r.nextElementSibling.textContent.trim();
    knob.style.transform = "rotate(" + r.dataset.angle + "deg)";
    dial.setAttribute("data-on", "1");
    big.textContent = label; sub.textContent = r.dataset.sub;
    if (!user || !form) return;
    const sel = form.querySelector("[name=service]"), sit = form.querySelector("[name=description]");
    if (sel) { const o = [...sel.options].find((x) => x.text === r.dataset.svc); if (o) sel.value = o.value || o.text; }
    if (sit) {
      const line = dial.dataset.line + ": " + label.toLowerCase();
      if (sit.value === "" || sit.value === lastAuto) { sit.value = line; lastAuto = line; }
    }
  };
  radios.forEach((r) => r.addEventListener("change", () => { if (r.checked) apply(r, true); }));
  knob.addEventListener("click", () => {
    const i = radios.findIndex((r) => r.checked), n = radios[(i + 1) % radios.length];
    n.checked = true; apply(n, true);
  });
  const on = radios.find((r) => r.checked);
  if (on) apply(on, false);
})();
