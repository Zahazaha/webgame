// shared/character.js
import { mountStartOverlay } from "./start-overlay.js";

/**
 * Инициализация персонажа и диалогового окна
 * @param {HTMLElement} root - корневой элемент stage
 * @param {Function} onReady - функция, вызывается после появления персонажа и диалога
 */
export function initCharacter(root, onReady) {
  const container = root.querySelector(".character-container");
  const dialog = root.querySelector(".dialog-box");

  mountStartOverlay(root, () => {
    // персонаж выезжает снизу
    container.classList.add("active");

    // диалог появляется чуть позже
    setTimeout(() => dialog.classList.add("active"), 800);

    if (typeof onReady === "function") {
      onReady(container, dialog);
    }
  });
}
