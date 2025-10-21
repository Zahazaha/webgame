// shared/sky-snow.js
export function spawnStars(container, count = 50) {
  if (!container) return;
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.top = Math.random() * 100 + "vh";
    star.style.left = Math.random() * 100 + "vw";
    star.style.animationDelay = Math.random() * 10 + "s";
    container.appendChild(star);
  }
}

export function startSnow(container) {
  if (!container) return null;
  return setInterval(() => {
    const flakes = container.querySelectorAll(".snowflake");
    if (flakes.length < 20) {
      createSnowflake(container);
    }
  }, 500);
}

function createSnowflake(container) {
  const flake = document.createElement("div");
  flake.className = "snowflake";
  flake.textContent = "❄";

  flake.style.left = Math.random() * 100 + "vw";
  flake.style.animationDuration = 5 + Math.random() * 5 + "s";
  flake.style.fontSize = Math.random() * 1.5 + 1 + "rem";
  flake.style.opacity = (0.7 + Math.random() * 0.3).toFixed(2);

  flake.addEventListener("animationend", () => flake.remove());
  container.appendChild(flake);
}
