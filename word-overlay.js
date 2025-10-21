// shared/word-overlay.js
import { store } from "../store.js";

export function showWordOverlay(root, triggerEl, onClose) {
  let content = "";

  if (store.mode === "words") {
    const word = getRandomItem(store.words);
    if (word) {
      content = `<div class="word-overlay-content"><p>${word}</p></div>`;
    }
  }
  else if (store.mode === "pictures") {
    const file = getRandomItem(store.pictures);
    if (file) {
      content = `
        <div class="word-overlay-content">
          <img src="${URL.createObjectURL(file)}" alt="picture">
        </div>`;
    }
  }
  else if (store.mode === "words-pictures") {
    const pair = getRandomItem(store.wordPictures);
    if (pair) {
      content = `
        <div class="word-picture-overlay">
          <img src="${URL.createObjectURL(pair.image)}" alt="${pair.word}">
          <p>${pair.word}</p>
        </div>`;
    }
  }

  const overlay = document.createElement("div");
  overlay.className = "word-overlay";
  overlay.innerHTML = content || "No data";

  requestAnimationFrame(() => overlay.classList.add("visible"));

  overlay.addEventListener("click", () => {
    overlay.classList.remove("visible");
    setTimeout(() => overlay.remove(), 500);

    if (triggerEl) {
      triggerEl.classList.add("used");
    }

    if (onClose) onClose(); // кастомное действие для stage
  });

  root.appendChild(overlay);
}

function getRandomItem(arr) {
  if (!arr || arr.length === 0) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}
