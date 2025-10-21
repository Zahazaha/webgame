// shared/stage-utils.js
import { loadCSS, unloadCSS } from "./css-loader.js";


/**
 * Подключить CSS для уровня
 * @param {Array} cssFiles - массив [href, id]
 */
export function mountStage(cssFiles = []) {
  cssFiles.forEach(([href, id]) => loadCSS(href, id));
}

/**
 * Отключить CSS и очистить таймеры
 * @param {Array} cssIds - массив id для <link>
 * @param {Array} intervals - массив setInterval/setTimeout id
 */
export function unmountStage(cssIds = [], intervals = []) {
  cssIds.forEach(id => unloadCSS(id));
  intervals.forEach(i => clearInterval(i));
}
