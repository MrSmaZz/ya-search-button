document.addEventListener("contextmenu", (e) => {
  const x = e.clientX;
  const y = e.clientY;
  window.__lastContextX = x;
  window.__lastContextY = y;
  window.__lastContextImg = null;

  let best = null;
  let bestArea = Infinity;

  for (const img of document.images) {
    const src = img.currentSrc || img.src;
    if (!src || !src.startsWith("http")) continue;
    const r = img.getBoundingClientRect();
    if (r.width < 40 || r.height < 40) continue;
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;

    const area = r.width * r.height;
    if (area < bestArea) {
      bestArea = area;
      best = src;
    }
  }

  window.__lastContextImg = best;
}, true);
