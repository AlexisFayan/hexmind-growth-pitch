/* ============================================================
   HEXMIND — render content into the hub
   ============================================================ */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const el = (id) => document.getElementById(id);
  const bold = (t) => t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const tags = (t) =>
    t.replace(/\{\{([^}]+)\}\}/g, '<span style="color:var(--hex)">{{$1}}</span>')
     .replace(/\[([^\]]+)\]/g, '<b style="color:var(--gold)">[$1]</b>');

  /* ---- Personas ---- */
  if (el("persona-grid")) {
    el("persona-grid").innerHTML = PERSONAS.map((p, i) => `
      <div class="panel persona reveal d${i % 4}">
        <span class="panel__corner tl"></span><span class="panel__corner br"></span>
        <div class="persona__top">
          <div class="persona__av">${p.emoji}</div>
          <div><div class="persona__name">${p.name}</div><div class="persona__arch">${p.archetype} · ${p.age}</div></div>
        </div>
        <p class="muted" style="font-size:0.88rem">${p.bio}</p>
        <div class="persona__quote">"${p.quote}"</div>
        <div class="persona__row"><b>Core pain</b>${p.pain}</div>
        <div class="persona__row"><b>Where we reach them</b><div class="chips">${p.channels.map((c) => `<span class="chip">${c}</span>`).join("")}</div></div>
        <div class="persona__row"><b>HEXMIND hook</b><span style="color:var(--gold-bright)">${p.hook}</span></div>
      </div>`).join("");
  }

  /* ---- Benchmark matrix (reduced capability columns) ---- */
  if (el("bm-matrix-table")) {
    const COLS = [0, 3, 5, 6, 7, 8, 9];
    const cls = (v) =>
      /^Yes/.test(v) ? "ok" : /^No/.test(v) ? "no" : /(Weak|Partial|Minimal|unscaled|chaotic)/i.test(v) ? "mid" : "";
    const cell = (v) => {
      if (v === "Yes") return '<span class="ok">✓</span>';
      if (v === "No") return '<span class="no">✗</span>';
      return v;
    };
    const head = COLS.map((c) => `<th>${BENCHMARK_MATRIX.columns[c]}</th>`).join("");
    const body = BENCHMARK_MATRIX.rows.map((r) => {
      const hl = r[0] === "HEXMIND" ? " class=\"tbl-hl\"" : "";
      return `<tr${hl}>${COLS.map((c, idx) => `<td class="${idx === 0 ? "" : cls(r[c])}">${idx === 0 ? r[0] : cell(r[c])}</td>`).join("")}</tr>`;
    }).join("");
    el("bm-matrix-table").innerHTML = `<table class="tbl"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  }

  /* ---- Benchmark players ---- */
  if (el("bm-players-grid")) {
    el("bm-players-grid").innerHTML = BENCHMARK_PLAYERS.map((c, i) => `
      <div class="panel reveal d${i % 2}">
        <h3 class="h-3" style="color:var(--gold-bright)">${c.name}</h3>
        <p class="muted" style="font-size:0.9rem;margin:8px 0 12px">${c.positioning}</p>
        <div class="persona__row" style="font-size:0.82rem;margin-bottom:8px"><b>Pricing</b>${c.pricing}</div>
        <div class="persona__row" style="font-size:0.82rem;margin-bottom:8px"><b>AI</b>${c.ai}</div>
        <div class="persona__row" style="font-size:0.82rem;margin-bottom:8px"><b>Growth model</b>${c.growth}</div>
        <div class="persona__row" style="font-size:0.86rem"><b style="color:var(--ember)">Blind spot</b><span style="color:var(--gold-bright)">${c.blind}</span></div>
      </div>`).join("");
  }

  /* ---- Benchmark white space ---- */
  if (el("bm-white-grid")) {
    el("bm-white-grid").innerHTML = BENCHMARK_WHITE.map((w, i) => `
      <div class="panel panel--hex reveal d${i % 2}">
        <h3 class="h-3 text-hex">${w.t}</h3>
        <p class="muted mt-s" style="font-size:0.92rem">${w.d}</p>
      </div>`).join("");
    el("bm-positioning").textContent = BENCHMARK_POSITIONING;
  }

  /* ---- Hack loops ---- */
  if (el("hack-grid")) {
    el("hack-grid").innerHTML = HACK.map((h, i) => `
      <div class="panel reveal d${i % 2}">
        <span class="panel__corner tl"></span><span class="panel__corner br"></span>
        <h3 class="h-3" style="color:var(--gold-bright)">${h.t}</h3>
        <p class="muted mt-s" style="font-size:0.93rem">${h.d}</p>
      </div>`).join("");
    el("hack-extras").innerHTML = HACK_EXTRAS.map((x) =>
      `<div style="display:flex;gap:11px;align-items:flex-start"><span style="color:var(--toxic);margin-top:4px">◆</span><span class="muted" style="font-size:0.9rem">${x}</span></div>`).join("");
  }

  /* ---- Architecture flow ---- */
  if (el("flow-layers")) {
    const cls = ["", "layer-l1", "layer-l2", "layer-l3", "layer-l4"];
    el("flow-layers").innerHTML = ARCH_LAYERS.map((L, i) => {
      const nodes = ARCH_NODES.filter((n) => n.layer === L.n)
        .map((n) => `<div class="node"><div class="node__l">${n.label}</div><div class="node__d">${n.desc}</div></div>`).join("");
      const arrow = i < ARCH_LAYERS.length - 1 ? '<div class="flow__arrow">▼</div>' : "";
      return `
      <div class="flow__layer ${cls[L.n]} reveal">
        <h4><span class="flow__num">${L.n}</span> ${L.name}</h4>
        <p class="muted" style="font-size:0.92rem">${L.purpose}</p>
        <div class="tag-row mt-s">${L.tools.map((t) => `<span class="pill">${t}</span>`).join("")}</div>
        <div class="flow__nodes">${nodes}</div>
        <p class="faint" style="font-size:0.84rem;margin-top:14px">${L.detail}</p>
      </div>${arrow}`;
    }).join("");
  }

  /* ---- Stack table ---- */
  if (el("stack-table")) {
    const rows = ARCH_STACK.map((s) => `
      <tr><td>${s.tool}</td><td><span style="color:var(--hex)">${s.role}</span></td><td class="muted">${s.why}</td><td><span class="ok mono">${s.cost}</span></td></tr>`).join("");
    el("stack-table").innerHTML = `<table class="tbl"><thead><tr><th>Tool</th><th>Role</th><th>Why this, not a gas factory</th><th>Cost</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  /* ---- Scaling ---- */
  if (el("scaling-list")) {
    el("scaling-list").innerHTML = ARCH_SCALING.map((s) =>
      `<div style="display:flex;gap:11px;align-items:flex-start"><span style="color:var(--hex);margin-top:4px">◆</span><span class="muted" style="font-size:0.9rem">${s}</span></div>`).join("");
  }

  /* ---- Copywriting ---- */
  if (el("copy-grid")) {
    el("copy-grid").innerHTML = COPY_RENDERED.map((c, i) => `
      <div class="panel reveal d${i % 2} ${c.kind === "rendered" ? "panel--hex" : ""}">
        <div class="flex between" style="margin-bottom:10px">
          <h3 class="h-3" style="font-size:1.05rem">${c.channel}</h3>
          <span class="pill ${c.kind === "rendered" ? "pill--hex" : ""}">${c.framework}</span>
        </div>
        <p class="badge-soft" style="margin-bottom:12px">${c.context}</p>
        <div class="term"><div class="term__body" style="white-space:pre-wrap;font-size:0.78rem;line-height:1.7">${tags(c.msg)}</div></div>
      </div>`).join("");
  }

  /* ---- Funnel ---- */
  if (el("funnel")) {
    el("funnel").innerHTML = FUNNEL.map((f, i) => {
      const n = parseInt(f.volume.replace(/,/g, ""), 10);
      const w = Math.max(14, (n / 50000) * 100);
      const ret = i >= 5 ? " ret" : "";
      return `<div class="funnel__row">
        <div class="funnel__bar${ret}"><span class="fill" style="width:${w}%"></span><span class="lab">${f.stage}</span><span class="val">${f.volume}/mo</span></div>
        <div class="funnel__rate">${f.rate}</div></div>`;
    }).join("");
  }

  /* ---- Assumptions ---- */
  if (el("assumptions")) {
    el("assumptions").innerHTML = ASSUMPTIONS.map((a) => `<li>${a}</li>`).join("");
  }

  /* ---- Hypotheses table ---- */
  if (el("hyp-table")) {
    const rows = HYPOTHESES.map((h) =>
      `<tr><td>${h[0]}</td><td class="muted">${h[1]}</td><td class="no">${h[2]}</td><td class="ok">${h[3]}</td><td class="muted" style="font-size:0.84rem">${h[4]}</td></tr>`).join("");
    el("hyp-table").innerHTML = `<table class="tbl"><thead><tr><th>Lever</th><th>Metric</th><th>Baseline</th><th>Target</th><th>Rationale</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  /* ---- Experiments table ---- */
  if (el("exp-table")) {
    const rows = EXPERIMENTS.map((e) => {
      const ice = e[5];
      const col = ice >= 7.7 ? "ok" : ice >= 7 ? "mid" : "muted";
      return `<tr><td>${e[0]}</td><td class="muted" style="font-size:0.85rem">${e[1]}</td><td>${e[2]}</td><td>${e[3]}</td><td>${e[4]}</td><td class="${col}" style="font-weight:700">${ice.toFixed(1)}</td></tr>`;
    }).join("");
    el("exp-table").innerHTML = `<table class="tbl"><thead><tr><th>Experiment</th><th>Hypothesis</th><th>I</th><th>C</th><th>E</th><th>ICE</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  /* ---- Q&A + Risks accordion ---- */
  if (el("qa-acc")) {
    const items = QA.concat(RISKS);
    el("qa-acc").innerHTML = items.map((it) => `
      <div class="acc__item">
        <button class="acc__q">${it.q}<span class="ic">+</span></button>
        <div class="acc__a"><div>${it.a}</div></div>
      </div>`).join("");
  }

  /* ---- Roadmap ---- */
  if (el("roadmap")) {
    el("roadmap").innerHTML = ROADMAP.map((r, i) => `
      <div class="step">
        <div class="step__dot">${i + 1}</div>
        <div class="step__body">
          <div class="badge-soft">${r.phase} · ${r.time}</div>
          <h4 style="margin:4px 0 6px">${r.title}</h4>
          <p class="muted" style="font-size:0.9rem">${r.d}</p>
        </div>
      </div>`).join("");
  }

  /* ---- Guardrails ---- */
  if (el("guardrails")) {
    el("guardrails").innerHTML = GUARDRAILS.map((g) => `<li>${g}</li>`).join("");
  }
})();
