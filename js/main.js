/* Page behaviour: logos, Selected work carousel and drawer, Experience,
   footer clock, menu, How I work comments, scroll reveals. Content lives in data.js. */

{
  const stampFile = (w) => (w.stamp.includes(".") ? w.stamp : w.stamp + ".webp");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* Impact, Education and Know-how (content in data.js) */
  document.getElementById("impact").innerHTML = IMPACT.map(
    (c) =>
      `<div class="icard"><span class="num">${esc(c.number)}<em>${esc(c.word)}</em></span><p>${esc(c.text)}</p><span class="tag">${esc(c.company)}</span></div>`,
  ).join("");
  document.getElementById("education").innerHTML = EDUCATION.map(
    (e) =>
      `<div class="ir"><span class="lg${e.logo && e.fill ? " fill" : ""}" aria-hidden="true">${e.logo ? `<img src="${e.logo}" alt="">` : esc(e.letters || e.title[0])}</span><div><b>${esc(e.title)}</b><span>${esc(e.detail)}</span></div></div>`,
  ).join("");
  document.getElementById("knowhow").textContent = KNOW_HOW.join(", ");
  {
    const box = document.getElementById("logos");
    const item = (t) =>
      `<span class="team"><img src="${t.logo}" alt="" width="18" height="18"${t.outline ? ' class="lt"' : ""}>${t.name}</span>`;
    const g = COMPANIES.map(item).join("");
    box.setAttribute("role", "list");
    box.setAttribute("aria-label", "Teams: " + COMPANIES.map((t) => t.name).join(", "));
    box.innerHTML = `<div class="track"><div class="group">${g}</div><div class="group" aria-hidden="true">${g}</div></div>`;
  }
  document.getElementById("tools").innerHTML = TOOLS.map(
    (t) =>
      `<span class="tl">${t.logo ? `<img class="timg${t.square ? " sq" : ""}" src="${t.logo}" width="14" height="14" alt="">` : `<b class="mono" aria-hidden="true">${t.name[0]}</b>`}${t.name}</span>`,
  ).join("");

  const grid = document.getElementById("work-grid");
  grid.innerHTML = WORK.map(
    (w, i) =>
      `<button class="card" type="button" data-i="${i}" aria-haspopup="dialog"><span class="stw"><img class="thumb" src="assets/thumbs/${stampFile(w)}" alt="${w.company} stamp: ${w.title}" loading="lazy"><svg class=\"cancel\" viewBox=\"0 0 145 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M8 64 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0\"/><path d=\"M8 72 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0\"/><path d=\"M8 80 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0\"/><path d=\"M8 88 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0\"/><circle cx=\"122\" cy=\"76\" r=\"15\"/><text x=\"122\" y=\"79\" text-anchor=\"middle\">LDN</text></svg></span><span class="cbody"><span class="ctitle">${w.title}</span><span class="cdesc">${w.summary}</span><span class="cco">Read the full case <span aria-hidden="true">→</span></span></span></button>`,
  ).join("");
  {
    const pv = document.getElementById("wprev"),
      nx = document.getElementById("wnext");
    const step = (d) => {
      const c = grid.querySelector(".card");
      grid.scrollBy({
        left: d * (c.getBoundingClientRect().width + 18),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    };
    const upd = () => {
      const end = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 4;
      pv.disabled = grid.scrollLeft < 4;
      nx.disabled = end;
      grid.classList.toggle("end", end);
    };
    pv.addEventListener("click", () => step(-1));
    nx.addEventListener("click", () => step(1));
    grid.addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    upd();
    addEventListener("load", upd);
    grid.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      }
    });
  }
  const dlg = document.getElementById("dlg");
  const SW = {
    amex: 0.9591,
    "chase-model": 0.9386,
    "elsevier-ck": 0.9364,
    "chase-governance": 0.9727,
    rcoa: 0.9432,
    jmmb: 0.9523,
    "data-governance": 0.9523,
    verizon: 0.9295,
    "elsevier-ai": 0.9386,
  };
  let curSW = 0.95;
  const openStory = (i) => {
    const w = WORK[i];
    curSW = SW[w.stamp] || 0.95;
    document.getElementById("dimg").src = `assets/thumbs/${stampFile(w)}`;
    document.getElementById("dmeta").textContent = `${w.company} · ${w.years}`;
    document.getElementById("dtitle").textContent = w.title;
    document.getElementById("dbody").innerHTML =
      `<h4>The situation</h4><p>${w.situation}</p><h4>What I did</h4><ul>${w.actions.map((x) => `<li>${x}</li>`).join("")}</ul><h4>What changed</h4><ul>${w.results.map((x) => `<li>${x}</li>`).join("")}</ul>`;
    if (dlg.showModal) {
      const sb = innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty("--sb", sb + "px");
      document.documentElement.classList.add("locked");
      dlg.showModal();
      dscroll.scrollTop = 0;
      dscroll.focus({ preventScroll: true });
      measure();
      if (document.fonts)
        document.fonts.ready.then(() => {
          if (dlg.open) measure();
        });
      if (!dimgEl.complete) dimgEl.onload = measure;
      void dlg.offsetWidth;
      dlg.classList.add("in");
    }
  };
  const dscroll = document.getElementById("dscroll"),
    dhead = document.getElementById("dhead"),
    dimgw = document.getElementById("dimgw"),
    dimgEl = document.getElementById("dimg"),
    dmeta = document.getElementById("dmeta"),
    dtitle = document.getElementById("dtitle"),
    dhEl = document.getElementById("dh");
  let H0 = 0,
    HC = 0;
  const lerp = (a, b, t) => a + (b - a) * t;
  const setHead = (p) => {
    const W = dlg.clientWidth,
      ix = 0.052,
      iy = 0.072,
      aw = curSW - 2 * ix,
      ah = 1 - 2 * iy,
      cw = 440,
      ch = 300;
    const fullH = Math.round((W * (ah * ch)) / (aw * cw)),
      bannerH = Math.min(110, fullH),
      wrapH = lerp(fullH, bannerH, p);
    const sc = Math.max(W / (aw * cw), wrapH / (ah * ch)),
      iw = cw * sc,
      ih = ch * sc;
    dimgw.style.margin = "0";
    dimgw.style.height = wrapH + "px";
    dimgEl.style.width = iw + "px";
    dimgEl.style.height = ih + "px";
    dimgEl.style.left = -(ix * iw) - (aw * iw - W) / 2 + "px";
    dimgEl.style.top = -(iy * ih) - (ah * ih - wrapH) / 2 + "px";
    dhEl.style.padding = `${lerp(20, 12, p)}px 28px ${lerp(6, 12, p)}px`;
    dhead.classList.toggle("compact", p > 0.98);
  };
  const measure = () => {
    setHead(0);
    H0 = dhead.offsetHeight;
    setHead(1);
    HC = dhead.offsetHeight;
    dscroll.style.paddingTop = H0 + "px";
    onDScroll();
  };
  let dRaf = 0;
  const onDScroll = () => {
    cancelAnimationFrame(dRaf);
    dRaf = requestAnimationFrame(() => {
      const p = Math.min(1, Math.max(0, dscroll.scrollTop / Math.max(1, H0 - HC)));
      setHead(p);
    });
  };
  dscroll.addEventListener("scroll", onDScroll, { passive: true });
  addEventListener("resize", () => {
    if (dlg.open) measure();
  });
  const closeDrawer = () => {
    if (!dlg.open) return;
    dlg.classList.remove("in");
    const done = () => {
      dlg.close();
      document.documentElement.classList.remove("locked");
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) done();
    else setTimeout(done, 380);
  };
  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".card");
    if (b) openStory(+b.dataset.i);
  });
  document.getElementById("dclose").addEventListener("click", closeDrawer);
  dlg.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeDrawer();
  });
  dlg.addEventListener("close", () => document.documentElement.classList.remove("locked"));
  dlg.addEventListener("click", (e) => {
    const r = dlg.getBoundingClientRect();
    if (e.clientX < r.left) closeDrawer();
  });

  {
    const xpEl = document.getElementById("xp");
    const drawer = document.getElementById("experience-drawer");
    const closeButton = document.getElementById("experience-close");
    const scroller = document.getElementById("experience-drawer-scroll");
    let opener;

    const logoFor = (name) => {
      const company = COMPANIES.find((c) => c.name === name);
      if (!company) return "";
      return `<span class="xlogo${company.outline ? " lt" : ""}" aria-hidden="true"><img src="${company.logo}" alt=""></span>`;
    };
    const outcome = (title, style, points) => {
      if (!points?.length) return "";
      const items = points.slice(0, 2)
        .map((point) => `<li>${esc(point.replaceAll("&amp;", "&"))}</li>`)
        .join("");
      return `<div><b class="${style}">${title}</b><ul>${items}</ul></div>`;
    };

    xpEl.innerHTML = EXPERIENCE.map((item, i) => `
      <article class="rel${i > 2 ? " older" : ""}">
        <h3>${logoFor(item.logoCompany ?? item.company)}${esc(item.company)}</h3>
        <p class="role">${esc(item.role)} · ${esc(item.dates)}</p>
        <div class="ch">
          ${outcome("Shipped", "s", item.shipped)}
          ${outcome("Improved", "i", item.improved)}
        </div>
        ${item.approach?.length ? `
          <button class="xp-approach" type="button" data-role="${i}" aria-haspopup="dialog"
            aria-labelledby="xp-action-${i} xp-company-${i}">
            <span id="xp-action-${i}">How I did it</span>
            <span id="xp-company-${i}" hidden>${esc(item.company)}</span>
          </button>` : ""}
      </article>`).join("");

    const olderCount = EXPERIENCE.length - 3;
    if (olderCount > 0) {
      const more = document.createElement("button");
      more.className = "morerel";
      more.type = "button";
      more.setAttribute("aria-expanded", "false");
      more.setAttribute("aria-controls", "xp");
      more.textContent = `Show ${olderCount} more`;
      xpEl.after(more);
      more.addEventListener("click", () => {
        const expanded = xpEl.classList.toggle("all");
        more.setAttribute("aria-expanded", String(expanded));
        more.textContent = expanded ? "Show fewer" : `Show ${olderCount} more`;
      });
    }

    xpEl.addEventListener("click", (event) => {
      const button = event.target.closest(".xp-approach");
      if (!button) return;
      const item = EXPERIENCE[Number(button.dataset.role)];
      opener = button;
      document.getElementById("experience-company").textContent = item.company;
      document.getElementById("experience-role").textContent = `${item.role} · ${item.dates}`;
      scroller.innerHTML = `<p class="xp-drawer-blurb">${esc(item.blurb)}</p>` +
        item.approach.map((text) => `<p>${esc(text)}</p>`).join("");

      const root = document.documentElement;
      root.style.setProperty("--sb", `${innerWidth - root.clientWidth}px`);
      root.classList.add("locked");
      drawer.showModal();
      scroller.scrollTop = 0;
      void drawer.offsetWidth;
      drawer.classList.add("in");
    });

    closeButton.addEventListener("click", () => drawer.close());
    drawer.addEventListener("click", (event) => {
      if (event.target === drawer && event.clientX < drawer.getBoundingClientRect().left) {
        drawer.close();
      }
    });
    drawer.addEventListener("close", () => {
      drawer.classList.remove("in");
      document.documentElement.classList.remove("locked");
      opener?.focus({ preventScroll: true });
    });
  }

   let sdz = false;
  const clkB = document.getElementById("clk"),
    roll = document.getElementById("roll"),
    tL = document.getElementById("tL"),
    tS = document.getElementById("tS");
  const fmtT = (tz) =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(
      new Date(),
    );
  const fit = () => (roll.style.width = (sdz ? tS : tL).scrollWidth + "px");
  const tick = () => {
    tL.textContent = `London · ${fmtT("Europe/London")}`;
    tS.lastChild.textContent = `Santo Domingo · ${fmtT("America/Santo_Domingo")}`;
    fit();
  };
  tick();
  setInterval(tick, 30000);
  document.fonts && document.fonts.ready.then(fit);
  clkB.addEventListener("click", () => {
    sdz = !sdz;
    clkB.classList.toggle("sd", sdz);
    tL.setAttribute("aria-hidden", sdz);
    tS.setAttribute("aria-hidden", !sdz);
    fit();
  });
  {
    const base = document.title;
    let tt;
    document.addEventListener("visibilitychange", () => {
      clearTimeout(tt);
      if (document.hidden) document.title = "Intermission 🎭";
      else {
        document.title = "Act II · welcome back";
        tt = setTimeout(() => (document.title = base), 2200);
      }
    });
  }

  const menuBtn = document.getElementById("menuBtn"),
    mpill = document.getElementById("mpill"),
    mlinks = document.getElementById("mlinks"),
    mLinks = [...mlinks.querySelectorAll("a")];
  const inner = mlinks.firstElementChild;
  const setMenu = (o) => {
    mpill.classList.toggle("open", o);
    menuBtn.setAttribute("aria-expanded", o);
    const nv = mpill.parentElement,
      lim =
        getComputedStyle(nv).position === "fixed"
          ? innerWidth - 24
          : nv.getBoundingClientRect().right - 22;
    const room = lim - mpill.getBoundingClientRect().left - menuBtn.offsetWidth - 8 - 48;
    mlinks.style.maxWidth = o ? Math.min(inner.scrollWidth, Math.max(120, room)) + "px" : "0px";
    mLinks.forEach((a) => (a.tabIndex = o ? 0 : -1));
  };
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenu(!mpill.classList.contains("open"));
  });
  mLinks.forEach((a) => a.addEventListener("click", () => setTimeout(() => setMenu(false), 250)));
  document.addEventListener("click", (e) => {
    if (!mpill.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mpill.classList.contains("open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  addEventListener("resize", () => {
    if (mpill.classList.contains("open")) setMenu(true);
  });
  const secIO = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          mLinks.forEach((a) =>
            a.setAttribute(
              "aria-current",
              a.getAttribute("href") === "#" + e.target.id ? "true" : "false",
            ),
          );
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  ["about", "work", "experience", "how", "contact"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) secIO.observe(el);
  });
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  {
    const pri =
      '<span class="ico" title="High priority"><svg width="12" height="12" viewBox="0 0 12 12" aria-label="High priority"><rect x="1" y="7" width="2.4" height="4" rx=".6" fill="#55566a"/><rect x="4.8" y="4" width="2.4" height="7" rx=".6" fill="#55566a"/><rect x="8.6" y="1" width="2.4" height="10" rx=".6" fill="#55566a"/></svg></span>';
    const cm =
      '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2.5h8a1 1 0 0 1 1 1V8a1 1 0 0 1-1 1H5.2L3 10.8V9H2a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
    const el = document.getElementById("lin");
    el.innerHTML = HOW_I_WORK.map(
      (p) =>
        `<article class="iss" aria-label="${p.id}: ${p.title}"><div class="ib"><div class="top"><span>${p.id}</span><span class="av" title="Indira Reyes Oviedo">IR</span></div><h3><span>${p.title}</span></h3><p>${p.text}</p><div class="meta">${pri}${p.labels.map((t) => `<span class="chipl">${t}</span>`).join("")}<button type="button" class="cmt" aria-expanded="false" aria-label="Show comment from ${p.name}"><span class="ci">${cm}<i class="ndot" aria-hidden="true"></i></span>1</button></div></div><div class="popw"><div><div class="pop" role="note"><div class="who"><span class="av">${p.initials}</span>${p.name}</div><q>“${p.quote}”</q><small>${p.role}</small></div></div></div></article>`,
    ).join("");
    el.querySelectorAll(".cmt").forEach((b) =>
      b.addEventListener("click", () => {
        const c = b.closest(".iss");
        const o = c.classList.toggle("open");
        b.setAttribute("aria-expanded", o);
      }),
    );
    el.querySelectorAll(".cmt").forEach((b) => {
      const seen = () => b.classList.add("seen");
      ["mouseenter", "focus", "click"].forEach((e) => b.addEventListener(e, seen));
    });
    new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (!e.isIntersecting)
          el.querySelectorAll(".cmt.seen").forEach((b) => b.classList.remove("seen"));
      }),
    ).observe(el);
    const eq = () => {
      const ibs = [...el.querySelectorAll(".ib")];
      ibs.forEach((b) => (b.style.minHeight = ""));
      if (matchMedia("(max-width:640px)").matches) return;
      const h = Math.max(...ibs.map((b) => b.offsetHeight));
      ibs.forEach((b) => (b.style.minHeight = h + "px"));
    };
    eq();
    addEventListener("resize", eq);
    if (document.fonts) document.fonts.ready.then(eq);
  }

  /* Light / dark switch: follows the device (or host) setting until the visitor picks one. */
  {
    const btn = document.getElementById("themeBtn");
    const root = document.documentElement;
    const dark = () => {
      if (root.dataset.mode) return root.dataset.mode === "dark";
      const cs = getComputedStyle(root).colorScheme;
      if (cs === "dark" || cs === "light") return cs === "dark";
      return matchMedia("(prefers-color-scheme: dark)").matches;
    };
    const sync = () => btn.setAttribute("aria-checked", dark());
    sync();
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sync);
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    btn.addEventListener("click", () => {
      const next = dark() ? "light" : "dark";
      root.dataset.mode = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      sync();
    });
  }

}
