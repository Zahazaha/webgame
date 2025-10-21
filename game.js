import { initCharacter } from "../../../../shared/character.js";
import { loadCSS, unloadCSS } from "../../../../shared/css-loader.js";
import { mountStartOverlay } from "../../../../shared/start-overlay.js";
import { showWordOverlay } from "../../../../shared/word-overlay.js";
import { go } from "../../../../router.js";

let stageState = { step: 0, villainClicks: 0, removedTiles: 0, blocked: false };

function resetState() {
  stageState = { step: 0, villainClicks: 0, removedTiles: 0, blocked: false };
}

export function render() {
  return `
    <div class="stage-forest stage3">
      <div class="background-image"></div>

      <div class="character-container">
        <div class="dialog-box">Welcome to Stage 3!</div>
        <div class="character">
          <img src="./assets/img/ballerinacappucino3.png" alt="character">
        </div>
      </div>

      <div class="villain-container hidden">
        <div class="dialog-box">...</div>
        <div class="villain">
          <img src="./assets/img/forestvillian.png" alt="villain">
        </div>
      </div>

      <button id="startGameBtn" class="hidden">Start</button>
      <button id="backToMapBtn" class="hidden">Back to Map</button>

      <!-- игровое поле -->
      <div class="game-field hidden">
        <div class="tiles-grid"></div>
      </div>
    </div>
  `;
}

export function mount(root) {
  loadCSS("../../../../games/story/forest/stage3/game.css", "forest-stage3-css");

  mountStartOverlay(root, () => {
    initCharacter(root, (heroContainer, heroDialog) => {
      const hero = heroContainer.querySelector(".character");
      const villainContainer = root.querySelector(".villain-container");
      const villainDialog = villainContainer.querySelector(".dialog-box");
      const villainBox = villainContainer.querySelector(".villain");
      const startBtn = root.querySelector("#startGameBtn");

      // ✨ подсветка героя
      hero.classList.add("clickable-hint");

      hero.addEventListener("click", () => {
        if (stageState.step === 0) {
          hero.classList.remove("clickable-hint");
          heroDialog.textContent = "Oh no… someone is hiding!";
          stageState.step = 1;

          villainContainer.classList.remove("hidden");
          villainContainer.classList.add("active");
          villainDialog.textContent = "Hehehe… you won’t pass my forest!";
          villainDialog.classList.add("active");

          villainBox.classList.add("clickable-hint");
          villainBox.addEventListener("click", () => {
            villainBox.classList.remove("clickable-hint");

            if (stageState.villainClicks === 0) {
              villainDialog.textContent = "Try to clear the forest tiles!";
              stageState.villainClicks++;
              villainBox.classList.add("clickable-hint");
            } else if (stageState.villainClicks === 1) {
              villainDialog.textContent = "Let’s see if you can do it!";
              stageState.villainClicks++;
              startBtn.classList.remove("hidden");
              startBtn.classList.add("clickable-hint");

              startBtn.addEventListener(
                "click",
                () => {
                  startBtn.classList.remove("clickable-hint");
                  startBtn.classList.add("hidden");
                  startGame(root, heroDialog, villainDialog);
                },
                { once: true }
              );
            }
          });
        }
      });
    });
  }, resetState);
}

function startGame(root, heroDialog, villainDialog) {
  const gameField = root.querySelector(".game-field");
  const grid = gameField.querySelector(".tiles-grid");
  grid.innerHTML = "";

  // создаём 16 плиток
  for (let i = 1; i <= 16; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.textContent = i;

    tile.addEventListener("click", () => {
      if (!tile.classList.contains("used") && !stageState.blocked) {
        showWordOverlay(root, tile, () => {
          tile.textContent = "";
          tile.classList.add("used");
          stageState.removedTiles++;
          if (stageState.removedTiles === 16) {
            endStage(root, heroDialog, villainDialog);
          }
        });
      }
    });

    grid.appendChild(tile);
  }

  gameField.classList.remove("hidden");
}

function endStage(root, heroDialog, villainDialog) {
  const gameField = root.querySelector(".game-field");
  gameField.style.opacity = "1";
  gameField.style.transition = "opacity 1s ease";
  gameField.style.opacity = "0";

  setTimeout(() => {
    gameField.classList.add("hidden");
  }, 1000);

  villainDialog.textContent = "This is not the end!";
  stageState.blocked = true;

  const villainContainer = root.querySelector(".villain-container");
  const villainBox = villainContainer.querySelector(".villain");

  villainBox.classList.add("clickable-hint");
  villainBox.addEventListener(
    "click",
    () => {
      villainBox.classList.remove("clickable-hint");
      villainContainer.classList.add("fade-out");

      setTimeout(() => {
        villainContainer.remove();
        stageState.blocked = false;

        heroDialog.textContent = "We did it! Let’s move on.";
        const backBtn = root.querySelector("#backToMapBtn");
        backBtn.classList.remove("hidden");
        backBtn.classList.add("clickable-hint");

        backBtn.addEventListener(
          "click",
          () => {
            backBtn.classList.remove("clickable-hint");
            go("/map");
          },
          { once: true }
        );
      }, 1000);
    },
    { once: true }
  );
}

export function unmount() {
  unloadCSS("forest-stage3-css");
}
