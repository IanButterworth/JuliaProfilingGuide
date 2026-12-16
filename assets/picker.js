(function () {
  const QUESTIONS = [
    ["cpu", "Where does the time go?"], ["alloc", "What allocates?"], ["leak", "Why does memory grow?"],
    ["wait", "Why is it idle or blocked?"], ["latency", "Why is the first call slow?"],
    ["live", "What is this running process doing?"], ["timeline", "When does each thing happen?"],
    ["counters", "Is the hardware the limit?"], ["gpu", "What is my GPU doing?"],
    ["static", "Can I find it without running?"], ["bench", "Is this version faster?"],
  ];
  const SYSTEMS = [["", "Any"], ["linux", "Linux"], ["mac", "macOS"], ["win", "Windows"]];
  const EFFORT = [["3", "Anything"], ["2", "A package or app"], ["1", "Nothing to install"]];

  // Shows a few tiles at a time in random order, and fades one of them to another every few seconds.
  function showcase() {
    const root = document.querySelector(".showcase"), grid = root && root.querySelector(".tiles");
    if (!grid) return;
    const shuffle = (a) => {
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    };
    const wide = matchMedia("(min-width: 700px)");
    const waiting = shuffle([...grid.children]);
    let slots = [], turn = [], playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, busy = false, onScreen = true;

    function fill() {
      for (const s of slots) waiting.push(s.lastElementChild);
      slots = waiting.splice(0, wide.matches ? 6 : 4).map((tile) => {
        const s = document.createElement("div");
        s.className = "slot";
        tile.className = "shot-tile";
        s.append(tile);
        return s;
      });
      turn = [];
      grid.replaceChildren(...slots);
    }
    async function swap(slot) {
      const next = waiting.shift(), old = slot.lastElementChild, img = next.querySelector("img");
      img.loading = "eager";
      try { await img.decode(); } catch { /* show it anyway */ }
      if (!slot.isConnected) return void waiting.push(next);
      next.className = "shot-tile entering";
      slot.append(next);
      next.getBoundingClientRect();          // start the fade from fully transparent
      next.className = "shot-tile";
      old.className = "shot-tile leaving";
      old.tabIndex = -1;
      await new Promise((done) => setTimeout(done, 1000));
      old.remove();
      old.removeAttribute("tabindex");
      waiting.push(old);
    }
    async function step() {
      if (busy) return;
      busy = true;
      if (!turn.length) turn = shuffle([...slots]);
      await swap(turn.pop());
      busy = false;
    }
    async function others() {
      if (busy) return;
      busy = true;
      const all = shuffle([...slots]).map((s, i) => new Promise((done) => setTimeout(done, i * 120)).then(() => swap(s)));
      await Promise.all(all);
      busy = false;
    }
    const button = (text, act) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = text; b.onclick = act;
      return b;
    };
    const pause = button(playing ? "Pause" : "Play", () => { playing = !playing; pause.textContent = playing ? "Pause" : "Play"; });
    const bar = document.createElement("div");
    bar.className = "controls";
    bar.append(button("Show others", others), pause);
    root.append(bar);
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(grid);
    wide.addEventListener("change", fill);
    fill();
    setInterval(() => {
      if (playing && onScreen && !document.hidden && !grid.matches(":hover") && !grid.querySelector(":focus-visible")) step();
    }, 3500);
  }
  function start() {
    showcase();
    const root = document.getElementById("tool-picker");
    if (!root || !window.PROFILING_TOOLS) return;
    const base = window.documenterBaseURL || ".";
    const state = { ask: "cpu", os: "", setup: "3" };
    const el = (tag, props, ...kids) => {
      const e = Object.assign(document.createElement(tag), props || {});
      e.append(...kids);
      return e;
    };
    const count = el("p", { className: "count" });
    count.setAttribute("aria-live", "polite");
    const list = el("ul", { className: "cards" });

    function group(title, key, options) {
      const box = el("div", { className: "opts" });
      for (const [value, label] of options) {
        const b = el("button", { type: "button", textContent: label });
        b.setAttribute("aria-pressed", String(state[key] === value));
        b.onclick = () => {
          state[key] = value;
          for (const other of box.children) other.setAttribute("aria-pressed", String(other === b));
          render();
        };
        box.append(b);
      }
      return el("fieldset", {}, el("legend", { textContent: title }), box);
    }
    function render() {
      const hits = window.PROFILING_TOOLS
        .filter((t) => t.ask.includes(state.ask) && (!state.os || t.os.includes(state.os)) && t.setup <= +state.setup)
        .sort((a, b) => a.setup - b.setup);
      count.textContent = hits.length
        ? `${hits.length} tool${hits.length === 1 ? "" : "s"}, easiest to set up first`
        : "Nothing matches. Try allowing more setup.";
      list.replaceChildren(...hits.map((t) => {
        return el("li", {}, el("a", { className: "name", href: `${base}/${t.page}`, textContent: t.name }),
          el("p", { innerHTML: t.note }), el("p", { className: "pro", innerHTML: t.good }), el("p", { className: "con", innerHTML: t.bad }),
          el("span", { className: "meta", textContent: `${t.kind} · ${t.needs}` }));
      }));
    }
    root.replaceChildren(group("What do you want to know?", "ask", QUESTIONS),
      group("Where are you running?", "os", SYSTEMS), group("What can you install?", "setup", EFFORT), count, list);
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
