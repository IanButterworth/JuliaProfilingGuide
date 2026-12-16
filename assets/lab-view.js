(function () {
const lab = document.getElementById("lab"), LAB = window.LAB;
const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props || {}); e.append(...kids); return e; };
const ticks = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const ms = el("b"), mem = el("span"), box = el("div", { className: "flame" }), line = el("div", { className: "line" }), list = el("div");
lab.replaceChildren(el("div", { className: "clock" }, ms, mem), box, line, list);
const STAGE = ["randn", "smooth", "score", "rank", "histogram"];
const FIXES = [
  ["Stop copying slices", "<code>smooth</code> copies part of the array for every element.", "out[i] = mean(xs[lo:hi])", "out[i] = mean(@view xs[lo:hi])"],
  ["Stop building strings", "<code>histogram</code> turns every number into text, only to use it as a dictionary key.", "key = string(round(x; digits = 1))", "key = round(x; digits = 1)"],
  ["Give the field a type", "<code>score</code> is red because Julia can't know what <code>scale</code> is.", "scale", "scale::T"],
];
const on = [false, false, false], ROW = 24;
const bars = new Map();
// Join neighbours that are the same function on different lines, so bars keep their identity between variants.
function merge(nodes, path) {
  const by = new Map();
  for (const [name, at, n, flags, kids] of nodes) {
    const key = name.replace(/^#+(.+?)#.*/, "$1");
    const m = by.get(key) || { name: key, at, n: 0, red: 0, gc: 0, raw: [], best: 0 };
    m.n += n; if (flags & 1) m.red += n; if (flags & 2) m.gc += n;
    if (n > m.best) { m.best = n; m.at = at; }
    m.raw.push(...kids); by.set(key, m);
  }
  const out = [...by.values()];
  for (const m of out) { m.path = path + "/" + m.name; m.kids = merge(m.raw, m.path); m.self = m.n - m.kids.reduce((a, k) => a + k.n, 0); }
  const rank = (m) => (STAGE.includes(m.name) ? STAGE.indexOf(m.name) : 9);
  return out.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}
const cache = {};
function variant(key) {
  if (cache[key]) return cache[key];
  const v = LAB[key], top = v.tree;
  const inner = top[4].filter((k) => /pipeline/.test(k[0])).flatMap((k) => k[4]).concat(top[4].filter((k) => !/pipeline/.test(k[0])));
  const root = { name: "pipeline", at: "demo.jl", n: top[2], red: 0, gc: 0, path: "pipeline", kids: merge(inner, "pipeline") };
  root.self = root.n - root.kids.reduce((a, k) => a + k.n, 0);
  return (cache[key] = { ...v, root });
}
const worst = LAB["000"].ms;
function draw() {
  const v = variant(on.map(Number).join("")), W = box.clientWidth, depth = W < 600 ? 7 : 9, H = depth * ROW;
  box.style.height = H + "px";
  ms.textContent = v.ms.toFixed(1) + " ms";
  mem.textContent = `${v.allocs.toLocaleString("en")} allocations, ${v.mib} MiB`;
  const seen = new Set(), scale = (W * v.ms) / worst / v.root.n;
  (function put(n, x, d) {
    if (d >= depth) return;
    const w = n.n * scale;
    if (w < 1.5) return;
    seen.add(n.path);
    let b = bars.get(n.path);
    if (!b) { b = el("button", { type: "button" }); bars.set(n.path, b); box.append(b); b.onclick = b.onmouseenter = b.onfocus = () => tell(b.node); }
    b.node = n;
    const red = n.red > n.n / 2, gc = n.gc > n.n / 2;
    b.style.setProperty("--c", red ? "var(--hot)" : gc ? "var(--warm)" : ["#a9cbea", "#bcd8f0", "#9bc0e3"][(d + n.name.length) % 3]);
    b.style.transform = `translate(${x}px, ${H - (d + 1) * ROW}px)`; b.style.width = w + "px"; b.style.height = ROW + "px";
    b.className = w < 26 ? "thin" : "";
    b.tabIndex = w < 26 ? -1 : 0;
    b.textContent = w < 26 ? "" : n.name; b.setAttribute("aria-label", n.name);
    let kx = x; for (const k of n.kids) { put(k, kx, d + 1); kx += k.n * scale; }
  })(v.root, 0, 0);
  for (const [p, b] of bars) if (!seen.has(p)) { b.className = "gone"; b.style.width = "0px"; b.tabIndex = -1; }
  line.innerHTML = "Tap a bar to see what it is.";
  function tell(n) { line.innerHTML = `<b>${ticks(n.name)}</b> at ${n.at}: ${((n.n / v.root.n) * v.ms).toFixed(1)} ms, ${Math.round((100 * n.n) / v.root.n)}% of this run${n.red > n.n / 2 ? ". Dynamic dispatch" : n.gc > n.n / 2 ? ". Garbage collection" : ""}`; }
  box.tell = tell;
}
function tell(n) { box.tell(n); }
FIXES.forEach(([title, why, from, to], i) => {
  const c = el("input", { type: "checkbox" });
  c.onchange = () => { on[i] = c.checked; draw(); };
  list.append(el("label", {}, c, el("span", { innerHTML: `<b>${title}</b><br>${why}<code class="diff">− ${from}</code><code class="diff">+ ${to}</code>` })));
});
addEventListener("resize", draw);
draw();
})();
