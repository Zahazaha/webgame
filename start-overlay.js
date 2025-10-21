// shared/start-overlay.js

// ⏯️ Оверлэй для старта уровня
export function mountStartOverlay(root, onStart, onReset) {
  const overlay = document.createElement("div");
  overlay.className = "start-overlay";
  overlay.innerHTML = `<p>Click to Start</p>`;
  root.appendChild(overlay);

  overlay.addEventListener("click", () => {
    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";

    setTimeout(() => overlay.remove(), 500); // убираем из DOM

    if (onReset) onReset();   // 🔥 сначала сбросить состояние уровня
    if (onStart) onStart();   // потом запустить уровень
  });
}

// ✅ Оверлэй для перехода на следующий уровень
export function mountNextStageOverlay(root, onNext) {
  const overlay = document.createElement("div");
  overlay.className = "start-overlay";
  overlay.innerHTML = `<p>Next Stage</p>`;
  root.appendChild(overlay);

  overlay.addEventListener("click", () => {
    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";

    setTimeout(() => {
      overlay.remove();
      if (onNext) onNext(); // вызов callback для перехода
    }, 500);
  });
}
