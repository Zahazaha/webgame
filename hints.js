// shared/hints.js
// Универсальный переключатель подсветки/пульсации элементов

/**
 * Включает или выключает "подсказку" (пульсацию) для элемента
 * @param {HTMLElement} el - элемент, которому хотим подсветку
 * @param {boolean} active - true = включить, false = выключить
 */
export function setHint(el, active = true) {
  if (!el) return;
  if (active) {
    el.classList.add("clickable-hint");
  } else {
    el.classList.remove("clickable-hint");
  }
}
