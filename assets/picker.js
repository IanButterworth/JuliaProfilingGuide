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

  function showcase() {
    const slides = document.querySelector(".showcase .slides"), thumbs = [...document.querySelectorAll(".showcase .thumbs button")];
    if (!slides) return;
    const figures = [...slides.children];
    const left = (f) => f.offsetLeft - figures[0].offsetLeft;
    thumbs.forEach((b, i) => (b.onclick = () => slides.scrollTo({ left: left(figures[i]) })));
    const mark = () => {
      const end = slides.scrollLeft + slides.clientWidth >= slides.scrollWidth - 2;
      const i = end ? figures.length - 1 : figures.reduce((best, f, j) => Math.abs(left(f) - slides.scrollLeft) < Math.abs(left(figures[best]) - slides.scrollLeft) ? j : best, 0);
      thumbs.forEach((b, j) => b.setAttribute("aria-current", String(j === i)));
      const strip = thumbs[i].parentElement;
      strip.scrollTo({ left: thumbs[i].offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + thumbs[i].clientWidth / 2 });
    };
    slides.addEventListener("scroll", mark, { passive: true });
    mark();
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
