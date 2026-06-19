/* HEXMIND deck navigation */
(function () {
  "use strict";
  const slides = Array.from(document.querySelectorAll(".slide"));
  const bar = document.getElementById("deck-bar");
  const count = document.getElementById("deck-count");
  const notes = document.getElementById("notes");
  let i = 0;
  const total = slides.length;

  // honor #hash deep-link
  const fromHash = parseInt((location.hash || "").replace("#", ""), 10);
  if (!isNaN(fromHash) && fromHash >= 1 && fromHash <= total) i = fromHash - 1;

  function show(n) {
    i = Math.max(0, Math.min(total - 1, n));
    slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
    if (bar) bar.style.width = ((i + 1) / total) * 100 + "%";
    if (count) count.textContent = (i + 1) + " / " + total;
    if (notes) {
      const note = slides[i].dataset.notes;
      notes.innerHTML = note ? "<b>Speaker notes</b><br>" + note : "";
    }
    history.replaceState(null, "", "#" + (i + 1));
  }
  const next = () => show(i + 1);
  const prev = () => show(i - 1);

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
    else if (e.key === "Home") show(0);
    else if (e.key === "End") show(total - 1);
    else if (e.key.toLowerCase() === "n" && notes) notes.classList.toggle("show");
    else if (e.key.toLowerCase() === "f") {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    }
  });

  document.getElementById("nx")?.addEventListener("click", next);
  document.getElementById("pv")?.addEventListener("click", prev);
  document.getElementById("notes-toggle")?.addEventListener("click", () => notes?.classList.toggle("show"));

  // swipe
  let x0 = null;
  document.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  document.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    x0 = null;
  });

  show(i);
})();
