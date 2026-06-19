/* ============================================================
   HEXMIND — interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---- Nav: scrolled state + burger ---- */
  const nav = document.querySelector(".nav");
  const burger = document.querySelector(".nav__burger");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  if (burger && nav) {
    burger.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll(".nav__links a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  /* ---- Reveal on scroll ---- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---- Animated counters ---- */
  const fmt = (n, dec) => {
    if (dec) return n.toFixed(dec);
    return Math.round(n).toLocaleString("en-US");
  };
  const countIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const dec = (el.dataset.dec | 0);
        const pre = el.dataset.pre || "";
        const suf = el.dataset.suf || "";
        const dur = 1400;
        let start = 0;
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = pre + fmt(target * eased, dec) + suf;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = pre + fmt(target, dec) + suf;
        };
        requestAnimationFrame(tick);
        countIO.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));

  /* ---- Tabs ---- */
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const btns = group.querySelectorAll(".tabs__btn");
    const panels = group.querySelectorAll(".tabs__panel");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        const panel = group.querySelector("#" + btn.dataset.tab);
        if (panel) panel.classList.add("active");
      });
    });
  });

  /* ---- Accordion ---- */
  document.querySelectorAll(".acc__q").forEach((q) => {
    q.addEventListener("click", () => {
      const item = q.closest(".acc__item");
      const a = item.querySelector(".acc__a");
      const open = item.classList.contains("open");
      item.classList.toggle("open");
      a.style.maxHeight = open ? null : a.scrollHeight + "px";
    });
  });

  /* ---- Email capture (fake door) ---- */
  document.querySelectorAll(".capture").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = form.parentElement.querySelector(".capture__ok") || form.nextElementSibling;
      const input = form.querySelector("input");
      if (input && input.value && input.value.includes("@")) {
        if (ok) ok.style.display = "block";
        form.reset();
        // fake-door: record interest locally for demo KPI
        try {
          const c = (+localStorage.getItem("hexmind_signups") || 0) + 1;
          localStorage.setItem("hexmind_signups", c);
          const live = document.getElementById("live-signups");
          if (live) live.textContent = 1247 + c;
        } catch (_) {}
      }
    });
  });
  // hydrate fake live counter
  try {
    const live = document.getElementById("live-signups");
    if (live) live.textContent = 1247 + (+localStorage.getItem("hexmind_signups") || 0);
  } catch (_) {}

  /* ---- Lead-magnet quiz engine (data-driven) ---- */
  const quizRoot = document.getElementById("quiz");
  if (quizRoot && window.QUIZ_DATA) {
    const D = window.QUIZ_DATA;
    let step = 0;
    const scores = {};

    function tally(tag) {
      if (!tag) return;
      scores[tag] = (scores[tag] || 0) + 1;
    }
    function topArchetype() {
      let best = null,
        max = -1;
      D.archetypes.forEach((a) => {
        const s = scores[a.tag] || 0;
        if (s > max) {
          max = s;
          best = a;
        }
      });
      return best || D.archetypes[0];
    }
    function render() {
      const total = D.questions.length;
      if (step < total) {
        const q = D.questions[step];
        quizRoot.innerHTML = `
          <div class="quiz__bar"><i style="width:${(step / total) * 100}%"></i></div>
          <div class="badge-soft mb-m">QUESTION ${step + 1} / ${total}</div>
          <div class="quiz__q">${q.q}</div>
          <div class="quiz__opts">
            ${q.options
              .map(
                (o, i) =>
                  `<button class="quiz__opt" data-i="${i}">${o.label}</button>`
              )
              .join("")}
          </div>`;
        quizRoot.querySelectorAll(".quiz__opt").forEach((b) =>
          b.addEventListener("click", () => {
            tally(q.options[+b.dataset.i].tag);
            step++;
            render();
          })
        );
      } else {
        const a = topArchetype();
        quizRoot.innerHTML = `
          <div class="quiz__bar"><i style="width:100%"></i></div>
          <div class="quiz__result reveal in">
            <div class="av">${a.emoji}</div>
            <div class="badge-soft">YOUR ARCANE MAIN</div>
            <h3 class="h-sec" style="margin:8px 0 6px">${a.arcaneCharacter}</h3>
            <div class="pill pill--hex" style="margin-bottom:18px">Plays like ${a.lolChampion}</div>
            <p class="lead" style="margin:0 auto 16px">${a.playstyle}</p>
            <div class="panel" style="text-align:left;max-width:560px;margin:0 auto 22px">
              <div class="persona__row" style="margin-bottom:14px"><b>Your climb plan</b>${a.recommendation}</div>
              <div class="persona__row"><b>Tilt-rescue insight</b>${a.retentionHook}</div>
            </div>
            <p class="muted" style="max-width:440px;margin:0 auto 18px">Unlock the full AI audit + your matched mentor — drop your email and we'll send your personalized HEXMIND plan.</p>
            <form class="capture" style="justify-content:center">
              <input type="email" placeholder="summoner@email.gg" required />
              <button class="btn btn--gold" type="submit">Get my AI plan →</button>
            </form>
            <div class="capture__ok">⚡ Locked in. Your Arcane onboarding path is on its way, ${a.arcaneCharacter} main.</div>
            <button class="btn btn--ghost btn--sm" id="quiz-restart" style="margin-top:18px">↻ Retake</button>
          </div>`;
        // rebind capture + restart
        const f = quizRoot.querySelector(".capture");
        f.addEventListener("submit", (e) => {
          e.preventDefault();
          const input = f.querySelector("input");
          if (input.value.includes("@")) {
            quizRoot.querySelector(".capture__ok").style.display = "block";
            f.reset();
          }
        });
        quizRoot.querySelector("#quiz-restart").addEventListener("click", () => {
          step = 0;
          for (const k in scores) delete scores[k];
          render();
        });
      }
    }
    render();
  }

  /* ---- Make-scenario "live run" simulator ---- */
  const runBtn = document.getElementById("run-make");
  const runLog = document.getElementById("run-log");
  if (runBtn && runLog && window.RUN_STEPS) {
    runBtn.addEventListener("click", () => {
      runBtn.disabled = true;
      runBtn.textContent = "● Running scenario…";
      runLog.innerHTML = "";
      let i = 0;
      const steps = window.RUN_STEPS;
      const next = () => {
        if (i >= steps.length) {
          runBtn.disabled = false;
          runBtn.textContent = "▶ Run scenario again";
          return;
        }
        const line = document.createElement("div");
        line.innerHTML = steps[i];
        line.style.opacity = "0";
        line.style.transition = "opacity .3s";
        runLog.appendChild(line);
        runLog.scrollTop = runLog.scrollHeight;
        requestAnimationFrame(() => (line.style.opacity = "1"));
        i++;
        setTimeout(next, 620);
      };
      next();
    });
  }

  /* ---- Copy framework toggle (AIDA / PAS) handled by tabs ---- */

  /* ---- Year ---- */
  document.querySelectorAll("[data-year]").forEach((e) => (e.textContent = "2026"));
})();
