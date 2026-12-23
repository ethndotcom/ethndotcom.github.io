/* ---------- menu on small screens ---------- */
{
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  const set = (open) => {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close" : "Menu";
  };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); }
  });

  // underline the section being read
  const links = new Map([...nav.querySelectorAll("a")].map((a) => [a.hash.slice(1), a]));
  const seen = new IntersectionObserver((entries) => {
    for (const en of entries) {
      const link = links.get(en.target.id);
      if (en.isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-35% 0px -64% 0px" });
  for (const id of links.keys()) seen.observe(document.getElementById(id));
}

/* ---------- the name ----------
   Mona Sans has a width axis. Letters near the pointer get wider and the rest
   of the line gives up exactly that much room, so each name keeps its width. */
{
  const STEPS = [75, 87.5, 100, 112.5, 125];
  // advance width of each letter, in ems, at each step above (weight 900)
  const ADV = {
    E: [.38, .513, .646, .678, .71], T: [.391, .521, .651, .668, .684],
    H: [.495, .649, .802, .835, .868], A: [.497, .632, .766, .819, .871],
    N: [.487, .639, .79, .836, .881], P: [.473, .576, .679, .71, .74],
    I: [.245, .283, .321, .322, .323], R: [.477, .608, .738, .773, .807],
    Z: [.434, .538, .642, .671, .699]
  };
  const adv = (ch, w) => {
    const i = Math.min(3, Math.max(0, Math.floor((w - 75) / 12.5)));
    const t = (w - STEPS[i]) / 12.5;
    return ADV[ch][i] * (1 - t) + ADV[ch][i + 1] * t;
  };
  const clamp = (w) => Math.min(125, Math.max(75, w));
  const box = document.querySelector(".name");
  const lines = [[".first", 112], [".last", 95.1]].map(([sel, base]) => {
    const letters = [...box.querySelectorAll(sel + " i")].map((el) => ({ el, ch: el.textContent }));
    return { letters, base, total: letters.reduce((s, l) => s + adv(l.ch, base), 0) };
  });

  const measure = () => {
    const b = box.getBoundingClientRect();
    for (const line of lines) for (const l of line.letters) {
      const r = l.el.getBoundingClientRect();
      l.x = (r.left + r.width / 2 - b.left) / b.width;
      l.y = (r.top + r.height / 2 - b.top) / b.height;
    }
  };
  const draw = (px, py, amount) => {
    for (const line of lines) {
      const pull = line.letters.map((l) => 48 * amount * Math.exp(-((l.x - px) ** 2) / .022 - ((l.y - py) ** 2) / .16));
      let lo = 20, hi = 125;
      for (let k = 0; k < 18; k++) {
        const mid = (lo + hi) / 2;
        const sum = line.letters.reduce((s, l, i) => s + adv(l.ch, clamp(mid + pull[i])), 0);
        if (sum > line.total) hi = mid; else lo = mid;
      }
      line.letters.forEach((l, i) => {
        l.el.style.fontVariationSettings = `"wght" 900, "wdth" ${clamp(lo + pull[i]).toFixed(2)}`;
      });
    }
  };
  const reset = () => { for (const line of lines) for (const l of line.letters) l.el.style.fontVariationSettings = ""; };

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let to = { x: .5, y: .5, a: 0 }, at = { ...to }, raf = 0;
    const tick = () => {
      at.x += (to.x - at.x) * .2; at.y += (to.y - at.y) * .2; at.a += (to.a - at.a) * .14;
      if (to.a === 0 && at.a < .004) { raf = 0; at.a = 0; reset(); return; }
      draw(at.x, at.y, at.a);
      raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    box.addEventListener("pointermove", (e) => {
      const b = box.getBoundingClientRect();
      if (at.a < .02) { reset(); measure(); at.x = (e.clientX - b.left) / b.width; at.y = (e.clientY - b.top) / b.height; }
      to = { x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height, a: 1 };
      go();
    });
    for (const ev of ["pointerleave", "pointercancel", "pointerup"]) {
      box.addEventListener(ev, (e) => { if (ev !== "pointerup" || e.pointerType !== "mouse") { to.a = 0; go(); } });
    }
  }
}

/* ---------- Be Good terminal ---------- */
{
  const games = window.GAMES;
  const tabs = document.querySelector(".tabs");
  const screen = document.getElementById("screen");
  const form = document.getElementById("prompt");
  const label = form.querySelector("label");
  const input = document.getElementById("choice");
  const REPO = "https://github.com/ethndotcom/I-clicked-some-keys/tree/main/Games";
  let game = "python", open = null, hints = 0;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const button = (text, run, cls) => {
    const b = el("button", cls, text);
    b.type = "button";
    b.addEventListener("click", run);
    return b;
  };

  const say = (text, link) => {
    const last = screen.querySelector(".out:last-of-type");
    if (last && last.textContent.startsWith(text)) return;
    const out = el("pre", "out", text);
    if (link) {
      const a = el("a", "", "Get the games on GitHub");
      a.href = REPO; a.target = "_blank"; a.rel = "noopener";
      out.append(" ", a);
    }
    const cmds = screen.querySelector(".cmds");
    if (cmds) cmds.before(out); else screen.append(out);
  };

  const menu = (focus) => {
    const g = games[game];
    open = null; hints = 0;
    const banner = el("div", "banner");
    g.banner.forEach((line, i) => banner.append(...(i ? [el("br"), line] : [line])));
    const list = el("ol", "choices");
    g.items.forEach((item, i) => {
      const li = el("li");
      const b = button(null, () => challenge(i, true), "line-btn");
      b.append(el("span", "", `${i + 1}.`), el("span", "", item.name));
      li.append(b);
      list.append(li);
    });
    screen.replaceChildren(banner, el("p", "status", g.status), el("p", "ask", g.ask), list);
    label.textContent = "Enter your choice:";
    if (focus) screen.focus({ preventScroll: true });
  };

  const hint = () => {
    const h = games[game].items[open].hints;
    if (hints < h.length) { hints += 1; say(`HINT ${hints}: ${h[hints - 1]}`); }
    else say("No more hints available!");
  };
  const solution = () => {
    const s = games[game].items[open].solution;
    say(s ? `Solution:\n${s}` : "This one has no single answer. The game checks your code for the key pieces.", !s);
  };

  const challenge = (i, focus) => {
    const c = games[game].items[i];
    open = i; hints = 0;
    const cmds = el("div", "cmds");
    cmds.append(button("hint", hint));
    if (c.solution) cmds.append(button("solution", solution));
    cmds.append(button("menu", () => menu(true)));
    screen.replaceChildren(el("h4", "ch-title", c.title), el("pre", "ch-text", c.text), cmds);
    label.textContent = ">>>";
    if (focus) screen.focus({ preventScroll: true });
    const top = document.getElementById("term").getBoundingClientRect().top;
    if (top < 0) document.getElementById("term").scrollIntoView({ block: "start" });
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim().toLowerCase();
    input.value = "";
    if (!v) return;
    if (open === null) {
      const n = Number(v);
      if (Number.isInteger(n) && games[game].items[n - 1]) challenge(n - 1);
      else say("Invalid choice! Please try again.");
    } else if (v === "hint") hint();
    else if (v === "solution" || v === "quit") solution();
    else if (v === "menu" || v === "back") menu();
    else say("This page shows the challenges but can’t run your code. The real game can.", true);
  });

  const pick = (key, focus) => {
    game = key;
    for (const t of tabs.children) {
      const on = t.dataset.game === key;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    }
    menu();
  };
  for (const key of Object.keys(games)) {
    const t = button(games[key].tab, () => pick(key));
    t.setAttribute("role", "tab");
    t.setAttribute("aria-controls", "screen");
    t.dataset.game = key;
    tabs.append(t);
  }
  tabs.addEventListener("keydown", (e) => {
    const keys = Object.keys(games);
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); pick(keys[(keys.indexOf(game) + step + keys.length) % keys.length], true); }
  });
  form.hidden = false;
  pick("python");
}
