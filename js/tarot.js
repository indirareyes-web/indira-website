/* The moon button and the cosmic check-in: tonight's moon phase, the night-sky
   overlay and the tarot deal. Cards and pixel art live in data.js. */

let tarotGid = 0;
function tarotPx(name, size) {
  const g = TAROT_ART[name],
    n = g.length,
    id = "tg" + tarotGid++;
  let r = "";
  g.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c === "#") r += `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
    }),
  );
  return `<svg class="tpx" width="${size}" height="${size}" viewBox="0 0 ${n} ${n}" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="1" x2="0" y2="${n - 1}"><stop offset="0" stop-color="#f5c240"/><stop offset=".5" stop-color="#e8763c"/><stop offset="1" stop-color="#ec6f80"/></linearGradient></defs><g fill="url(#${id})">${r}</g></svg>`;
}
const tarotBack = () =>
  `<div class="tfr"><div class="tfr2 tback"><span class="tnum">✦</span><div class="tart">${tarotPx("eye", 50)}</div></div></div>`;
const tarotFront = (c) =>
  `<div class="tfr"><div class="tfr2"><span class="tnum">${c.number}</span><div class="tart">${tarotPx(c.icon, 58)}</div><div class="tplate">${c.name}</div></div></div>`;

/* The moon button and overlay only exist on the main page; deck.html just borrows the card drawing above. */
if (document.getElementById("moonb")) {
  const SYN = 29.530588853,
    REF = Date.UTC(2000, 0, 6, 18, 14) / 864e5,
    age = (((Date.now() / 864e5 - REF) % SYN) + SYN) % SYN;
  const PN = [
    "New moon",
    "Waxing crescent",
    "First quarter",
    "Waxing gibbous",
    "Full moon",
    "Waning gibbous",
    "Last quarter",
    "Waning crescent",
  ][Math.round((age / SYN) * 8) % 8];
  const w = age < SYN / 2,
    k = Math.cos((2 * Math.PI * age) / SYN),
    rx = Math.abs(k) * 8;
  const mb = document.getElementById("moonb");
  document.getElementById("mico").innerHTML =
    `<svg width="20" height="20" viewBox="0 0 18 18" aria-hidden="true"><defs><linearGradient id="mbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3d2"/><stop offset=".55" stop-color="#eedfa6"/><stop offset="1" stop-color="#d6c07c"/></linearGradient></defs><circle cx="9" cy="9" r="8" fill="#d3d5e2"/><path id="mpath" d="M9 1 A8 8 0 0 ${w ? 1 : 0} 9 17 A${rx} 8 0 0 ${k > 0 === w ? 0 : 1} 9 1Z" fill="url(#mbg)"/></svg>`;
  {
    const mp = document.getElementById("mpath"),
      shape = (a) => {
        const w = a < SYN / 2,
          k = Math.cos((2 * Math.PI * a) / SYN),
          rx = Math.abs(k) * 8;
        return `M9 1 A8 8 0 0 ${w ? 1 : 0} 9 17 A${rx.toFixed(2)} 8 0 0 ${k > 0 === w ? 0 : 1} 9 1Z`;
      };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let t0 = null,
        sp = 1,
        cur = age,
        last = 0;
      const loop = (t) => {
        if (t0 === null) {
          t0 = t;
          last = t;
        }
        const dt = t - last;
        last = t;
        cur = (cur + (((dt / 1000) * SYN) / 10) * sp) % SYN;
        mp.setAttribute("d", shape(cur));
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
      mb.addEventListener("mouseenter", () => (sp = 3));
      mb.addEventListener("mouseleave", () => (sp = 1));
    }
  }
  mb.title = PN + " · unblock my destiny";
  document.getElementById("tstars").innerHTML = Array.from(
    { length: 38 },
    () =>
      `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;--o:${(0.3 + Math.random() * 0.6).toFixed(2)};--d:${(1.4 + Math.random() * 2.6).toFixed(1)}s"></i>`,
  ).join("");
  document.getElementById("tbig").innerHTML =
    `<svg width="40" height="40" viewBox="0 0 18 18"><defs><linearGradient id="tbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3d2"/><stop offset=".55" stop-color="#eedfa6"/><stop offset="1" stop-color="#d6c07c"/></linearGradient></defs><circle cx="9" cy="9" r="8" fill="#2a2a40"/><path d="M9 1 A8 8 0 0 ${w ? 1 : 0} 9 17 A${rx} 8 0 0 ${k > 0 === w ? 0 : 1} 9 1Z" fill="url(#tbg)"/></svg>`;
  const pop = document.getElementById("tpop"),
    fan = document.getElementById("tfan"),
    rd = document.getElementById("tread"),
    hint = document.getElementById("thint");
  const fitTs = (h) =>
    Math.max(
      0.6,
      Math.min(1.5, (innerWidth - 24) / pop.offsetWidth, (innerHeight - 24) / h),
    ).toFixed(3);
  const morph = (fn) => {
    if (!pop.classList.contains("in") || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fn();
      return;
    }
    const h0 = pop.offsetHeight;
    fn();
    pop.style.height = "auto";
    const h1 = pop.offsetHeight;
    pop.style.height = h0 + "px";
    void pop.offsetHeight;
    pop.style.transition =
      "height .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1),opacity .3s";
    pop.style.height = h1 + "px";
    pop.style.setProperty("--ts", fitTs(h1));
    clearTimeout(pop._mt);
    pop._mt = setTimeout(() => {
      pop.style.height = "";
      pop.style.transition = "";
    }, 750);
  };

  let bag = [];
  const draw = () => {
    if (bag.length < 3) {
      const rest = TAROT_DECK.map((_, i) => i).filter((i) => !bag.includes(i));
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      bag = bag.concat(rest);
    }
    return bag.splice(0, 3);
  };
  function deal() {
    const hand = draw();
    morph(() => pop.classList.remove("done"));
    rd.innerHTML = "";
    hint.textContent =
      "Choose the card that speaks to you. The universe has already done the stakeholder alignment.";
    fan.className = "tfan";
    fan.innerHTML = hand
      .map(
        (i) =>
          `<div class="tcard" tabindex="0" role="button" aria-label="Choose this card" data-i="${i}"><div class="tin"><div class="tf back">${tarotBack()}</div><div class="tf front">${tarotFront(TAROT_DECK[i])}</div></div></div>`,
      )
      .join("");
    requestAnimationFrame(() => requestAnimationFrame(() => fan.classList.add("open")));
    fan.querySelectorAll(".tcard").forEach((c) => {
      const go = () => {
        if (fan.classList.contains("picked")) return;
        const card = TAROT_DECK[+c.dataset.i];

        c.classList.add("chosen");
        fan.classList.add("picked");
        c.removeAttribute("role");
        c.removeAttribute("tabindex");
        rd.innerHTML = `<small>${card.number}</small><b>${card.name}</b>${card.reading}`;
        morph(() => pop.classList.add("done"));
      };
      c.addEventListener("click", go);
      c.addEventListener("pointermove", (e) => {
        if (fan.classList.contains("picked")) return;
        const r = c.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        c.style.setProperty("--ry", (x * 16).toFixed(1) + "deg");
        c.style.setProperty("--rx", (-y * 14).toFixed(1) + "deg");
      });
      c.addEventListener("pointerleave", () => {
        c.style.removeProperty("--rx");
        c.style.removeProperty("--ry");
      });
      c.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });
  }
  const open = () => {
    pop.style.setProperty(
      "--ts",
      Math.max(
        0.6,
        Math.min(1.5, (innerWidth - 24) / pop.offsetWidth, (innerHeight - 24) / pop.offsetHeight),
      ).toFixed(3),
    );
    pop.classList.add("in");
    mb.setAttribute("aria-expanded", "true");
    deal();
    setTimeout(() => pop.focus({ preventScroll: true }), 350);
  };
  const close = () => {
    pop.classList.remove("in");
    mb.setAttribute("aria-expanded", "false");
  };
  mb.addEventListener("click", (e) => {
    e.stopPropagation();
    pop.classList.contains("in") ? close() : open();
  });
  document.getElementById("tagain").addEventListener("click", (e) => {
    e.stopPropagation();
    deal();
  });
  document.getElementById("tclose").addEventListener("click", (e) => {
    e.stopPropagation();
    close();
    mb.focus();
  });
  document.addEventListener("click", (e) => {
    if (pop.classList.contains("in") && !pop.contains(e.target)) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pop.classList.contains("in")) {
      close();
      mb.focus();
    }
  });
}
