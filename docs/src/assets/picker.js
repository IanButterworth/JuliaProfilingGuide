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
  // Every change is kept, so that Back can undo it.
  function showcase() {
    const root = document.querySelector(".showcase"), grid = root && root.querySelector(".tiles");
    if (!grid) return;
    const shuffle = (a) => {
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    };
    const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
    const wide = matchMedia("(min-width: 700px)");
    const tiles = shuffle([...grid.children]), lastSeen = new Map(tiles.map((t) => [t, 0]));
    let slots = [], turn = [], views = [], at = 0, clock = 0, changing = false, pending = null, onScreen = true;
    let resumeAt = 0;
    const still = matchMedia("(prefers-reduced-motion: reduce)"), mouse = matchMedia("(hover: hover)");

    const button = (text, act) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = text; b.onclick = act;
      return b;
    };
    const back = button("\u2190 Back", () => browse(-1)), next = button("Next \u2192", () => browse(1));

    // the tiles not on show, longest unseen first
    const unseen = () => tiles.filter((t) => !views[at].includes(t)).sort((a, b) => lastSeen.get(a) - lastSeen.get(b));
    const markSeen = () => { clock++; views[at].forEach((t) => lastSeen.set(t, clock)); };

    function reset() {
      const n = wide.matches ? 6 : 4;
      views = [tiles.slice(0, n)]; at = 0; turn = [];
      slots = views[0].map((tile) => {
        const s = document.createElement("div");
        s.className = "slot";
        tile.className = "shot-tile";
        tile.removeAttribute("tabindex");
        s.append(tile);
        return s;
      });
      grid.replaceChildren(...slots);
      markSeen();
      back.disabled = true;
    }
    async function swap(slot, tile, ms) {
      const old = slot.lastElementChild, img = tile.querySelector("img");
      if (old === tile) return;
      img.loading = "eager";
      try { await img.decode(); } catch { /* show it anyway */ }
      if (!slot.isConnected) return;
      slot.style.setProperty("--fade", ms + "ms");
      tile.removeAttribute("tabindex");
      tile.className = "shot-tile entering";
      slot.append(tile);
      tile.getBoundingClientRect();          // start the fade from fully transparent
      tile.className = "shot-tile";
      old.className = "shot-tile leaving";
      old.tabIndex = -1;
      await sleep(ms);
      if (old.parentNode === slot) old.remove();
    }
    async function go(by, ms, makeView) {
      if (changing) return;
      if (at + by < 0) return;
      changing = true;
      if (at + by === views.length) {
        views.push(makeView());
        if (views.length > 100) { views.shift(); at--; }
      }
      at += by;
      markSeen();
      back.disabled = at === 0;
      const view = views[at];
      await Promise.all(slots.map((s, i) => swap(s, view[i], ms)));
      changing = false;
      if (pending) { const p = pending; pending = null; browse(p); }
    }
    function browse(by) {
      resumeAt = Date.now() + 15000;
      if (changing) { pending = by; return; }
      go(by, 350, () => unseen().slice(0, slots.length));
    }
    function advance() {
      go(1, 900, () => {
        if (!turn.length) turn = shuffle(slots.map((_, i) => i));
        const view = [...views[at]];
        view[turn.pop()] = unseen()[0];
        return view;
      });
    }

    const bar = document.createElement("div");
    bar.className = "controls";
    bar.append(back, next);
    root.append(bar);

    let touch = null;
    grid.addEventListener("touchstart", (e) => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
    grid.addEventListener("touchend", (e) => {
      if (!touch) return;
      const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
      touch = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) browse(dx < 0 ? 1 : -1);
    }, { passive: true });

    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(grid);
    wide.addEventListener("change", reset);
    reset();
    setInterval(() => {
      if (still.matches || document.hidden || !onScreen || Date.now() < resumeAt) return;
      // a touch screen can leave the last tapped tile in the hover state
      if ((mouse.matches && grid.matches(":hover")) || grid.querySelector(":focus-visible")) return;
      advance();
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
