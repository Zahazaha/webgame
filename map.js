import { go } from "../router.js";

function spawnEffect(area, symbols) {
  const el = document.createElement("div");
  el.className = "snowflake"; // базовый класс с анимацией падения

  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left = Math.random() * 90 + "%";
  el.style.fontSize = (Math.random() * 1.5 + 0.9) + "rem";

  // ⏳ фиксированная анимация: длительность задаём в CSS
  el.style.animationDuration = "1s";

  area.appendChild(el);

  // удаляем после падения
  setTimeout(() => el.remove(), 5000);
}

export function render() {
  return `
    <main class="map-screen">
      <div class="background-image"></div>

      <section class="map-buttons">
        <div class="kingdom" id="kingdom-1"><button>Snow Kingdom</button><div class="effect-area"></div></div>
        <div class="kingdom" id="kingdom-2"><button>Cloud Kingdom</button><div class="effect-area"></div></div>
        <div class="kingdom" id="kingdom-3"><button>Forest Kingdom</button><div class="effect-area"></div></div>
        <div class="kingdom" id="kingdom-4"><button>Jungle Kingdom</button><div class="effect-area"></div></div>
        <div class="kingdom" id="kingdom-5"><button>Night Kingdom</button><div class="effect-area"></div></div>
        <div class="kingdom" id="kingdom-6"><button>Fire Kingdom</button><div class="effect-area"></div></div>
        <div class="kingdom" id="kingdom-7"><button>Candy Kingdom</button><div class="effect-area"></div></div>
        <div class="kingdom" id="kingdom-8"><button>Fruit Kingdom</button><div class="effect-area"></div></div>
      </section>
    </main>
  `;
}

export function mount(root) {
  // переходы
  root.querySelector("#kingdom-1 button").addEventListener("click", () => go("/snow/stage1"));
  root.querySelector("#kingdom-2 button").addEventListener("click", () => go("/cloud/stage1"));
  root.querySelector("#kingdom-3 button").addEventListener("click", () => go("/forest/stage1"));
  root.querySelector("#kingdom-4 button").addEventListener("click", () => go("/jungle/stage1"));
  root.querySelector("#kingdom-5 button").addEventListener("click", () => go("/night/stage1"));
  root.querySelector("#kingdom-6 button").addEventListener("click", () => go("/fire/stage1"));
  root.querySelector("#kingdom-7 button").addEventListener("click", () => go("/candy/stage1"));
  root.querySelector("#kingdom-8 button").addEventListener("click", () => go("/fruit/stage1"));


  // эффекты строго по порядку
  const bindings = [
    ["kingdom-1", ["❄️"], 800],        // снежное
    ["kingdom-2", ["☁️"], 900],        // облачное
    ["kingdom-3", ["🍃"], 800],        // лесное
    ["kingdom-4", ["🍌", "🥥"], 800],  // джунгли
    ["kingdom-5", ["✰"], 800],        // ночное
    ["kingdom-6", ["🔥"], 800],        // огненное
    ["kingdom-7", ["🍭"], 800],        // конфетное
    ["kingdom-8", ["🍎", "🍏"], 800],  // фруктовое
  ];

  const intervals = [];

  bindings.forEach(([id, symbols, period]) => {
    const box = root.querySelector(`#${id}`);
    if (!box) return;
    const area = box.querySelector(".effect-area");
    let timer = null;

    const start = () => {
      if (timer) return;
      timer = setInterval(() => spawnEffect(area, symbols), period);
      intervals.push(timer);
    };
    const stop = () => {
      if (!timer) return;
      clearInterval(timer);
      const idx = intervals.indexOf(timer);
      if (idx >= 0) intervals.splice(idx, 1);
      timer = null;
    };

    box.addEventListener("mouseenter", start);
    box.addEventListener("mouseleave", stop);
  });

  root.__effectIntervals = intervals;
}

export function unmount() {
  const root = document.querySelector(".map-screen");
  if (root && Array.isArray(root.__effectIntervals)) {
    root.__effectIntervals.forEach(clearInterval);
    root.__effectIntervals = [];
  }
}
