// shared/css-loader.js

/**
 * Подключить CSS-файл, если он ещё не подключён
 * @param {string} href - путь к CSS
 * @param {string} id - уникальный id для <link>
 */
export function loadCSS(href, id) {
  if (document.getElementById(id)) return;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.id = id;
  link.setAttribute("data-dynamic", "true"); // помечаем, что это динамическое подключение
  document.head.appendChild(link);
}

/**
 * Отключить CSS по id
 */
export function unloadCSS(id) {
  document.getElementById(id)?.remove();
}

/**
 * Удалить все динамически подключённые CSS
 */
export function unloadAllCSS() {
  document.querySelectorAll("link[data-dynamic]").forEach(link => link.remove());
}
