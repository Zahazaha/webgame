// shared/gamefield.js

/**
 * Создаёт игровое поле с предметами
 * @param {HTMLElement} root - корневой элемент stage
 * @param {string[]} emojis - список эмодзи
 * @param {Function} onItemClick - колбэк при клике на предмет
 */
export function createGameField(root, emojis, onItemClick) {
  const gameField = document.createElement("div");
  gameField.className = "game-field";

  emojis.forEach(e => {
    const el = document.createElement("div");
    el.className = "game-item";
    el.textContent = e;

    el.addEventListener("click", () => onItemClick(root, el));

    gameField.appendChild(el);
  });

  root.appendChild(gameField);
}
