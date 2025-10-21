// router.js
const outlet = document.getElementById("app");
const overlay = document.getElementById("fade-overlay"); // новый оверлей
let currentModule = null;

// маршруты
const routes = [
  { re: /^\/menu$/, load: () => import("./screens/menu.js") },
  { re: /^\/setup$/, load: () => import("./screens/study-setup.js") },
  { re: /^\/map$/, load: () => import("./screens/map.js") },

  // ❄️ снежное
  { re: /^\/snow\/stage1$/, load: () => import("./games/story/snow/stage1/game.js") },
  { re: /^\/snow\/stage2$/, load: () => import("./games/story/snow/stage2/game.js") },
  { re: /^\/snow\/stage3$/, load: () => import("./games/story/snow/stage3/game.js") },

  // ☁️ облачное
  { re: /^\/cloud\/stage1$/, load: () => import("./games/story/cloud/stage1/game.js") },
  { re: /^\/cloud\/stage2$/, load: () => import("./games/story/cloud/stage2/game.js") },
  { re: /^\/cloud\/stage3$/, load: () => import("./games/story/cloud/stage3/game.js") },

  { re: /^\/forest\/stage1$/, load: () => import("./games/story/forest/stage1/game.js") },
  { re: /^\/forest\/stage2$/, load: () => import("./games/story/forest/stage2/game.js") },
  { re: /^\/forest\/stage3$/, load: () => import("./games/story/forest/stage3/game.js") }
];



// функция перехода (можно вызвать вручную)
export function go(path) {
  location.hash = "#" + path;
}

// поиск подходящего маршрута
function parseRoute() {
  const hash = location.hash.slice(1) || "/menu";
  for (const r of routes) {
    const m = hash.match(r.re);
    if (m) return r.load(m);
  }
  // если ничего не нашли → открываем меню
  return routes[0].load();
}

// плавный переход через чёрный overlay
async function render() {
  // fade-out (затемняем экран)
  overlay.style.opacity = 1;
  await new Promise(r => setTimeout(r, 500));

  // выгружаем старый экран
  if (currentModule?.unmount) currentModule.unmount();

  // подгружаем новый
  currentModule = await parseRoute();
  outlet.innerHTML = currentModule.render();
  currentModule.mount?.(outlet);

  // fade-in (убираем чёрный)
  requestAnimationFrame(() => {
    overlay.style.opacity = 0;
  });
}

// слушаем изменения адреса
window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  if (!location.hash) go("/menu");
  render();
});
