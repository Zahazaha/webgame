import { go } from "../router.js";
import { setMode, setWords, setWordPictures, setPictures, debugStore } from "../store.js";

export function render() {
  return `
    <main>
      <header>
        <h1 id="setup-title">Choose Study Mode</h1>
      </header>
      <section class="menu-buttons">
        <nav>
          <button data-mode="words">Words Only</button>
          <button data-mode="words-pictures">Words + Pictures</button>
          <button data-mode="pictures">Pictures Only</button>
        </nav>
      </section>

      <!-- Words Only -->
      <section id="words-section" class="input-section" style="display:none;">
        <h2>Enter words (separated by commas)</h2>
        <textarea id="words-input" placeholder="apple, dog, house"></textarea>
        <div class="actions">
          <button id="save-words" class="action-button">Save & Continue</button>
          <button id="cancel-words" class="action-button">Cancel</button>
        </div>
      </section>

      <!-- Words + Pictures -->
      <section id="words-pictures-section" class="input-section" style="display:none;">
        <h2>Enter words and upload pictures</h2>
        <div id="pairs-container"></div>
        <button id="add-pair" class="action-button">+ Add</button>
        <div class="actions">
          <button id="save-words-pictures" class="action-button">Save & Continue</button>
          <button id="cancel-words-pictures" class="action-button">Cancel</button>
        </div>
      </section>

      <!-- Pictures Only -->
      <section id="pictures-section" class="input-section" style="display:none;">
        <h2>Upload pictures</h2>
        <div id="pictures-container"></div>
        <button id="add-picture" class="action-button">+ Add</button>
        <div class="actions">
          <button id="save-pictures" class="action-button">Save & Continue</button>
          <button id="cancel-pictures" class="action-button">Cancel</button>
        </div>
      </section>
    </main>
  `;
}

export function mount(root) {
  const menuButtons = root.querySelector(".menu-buttons");
  const title = root.querySelector("#setup-title");

  const wordsSection = root.querySelector("#words-section");
  const wordsPicturesSection = root.querySelector("#words-pictures-section");
  const picturesSection = root.querySelector("#pictures-section");

  const wordsInput = root.querySelector("#words-input");
  const pairsContainer = root.querySelector("#pairs-container");
  const picturesContainer = root.querySelector("#pictures-container");

  // функция для возврата в меню
  function showMenu() {
    menuButtons.style.display = "block";
    title.style.display = "block";
    wordsSection.style.display = "none";
    wordsPicturesSection.style.display = "none";
    picturesSection.style.display = "none";

    // очистка всех полей
    wordsInput.value = "";
    pairsContainer.innerHTML = "";
    picturesContainer.innerHTML = "";
  }

  // выбор режима
  root.querySelectorAll("button[data-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mode;
      menuButtons.style.display = "none";
      title.style.display = "none";

      if (mode === "words") {
        wordsSection.style.display = "flex";
      } else if (mode === "words-pictures") {
        wordsPicturesSection.style.display = "flex";
        if (pairsContainer.children.length === 0) {
          addWordPicturePair(); // добавляем только если пусто
        }
      } else if (mode === "pictures") {
        picturesSection.style.display = "flex";
        if (picturesContainer.children.length === 0) {
          addPictureField(); // добавляем только если пусто
        }
      }
    });
  });

  // Cancel
  root.querySelector("#cancel-words").addEventListener("click", showMenu);
  root.querySelector("#cancel-words-pictures").addEventListener("click", showMenu);
  root.querySelector("#cancel-pictures").addEventListener("click", showMenu);

  // Words Only
  root.querySelector("#save-words").addEventListener("click", () => {
    const input = wordsInput.value.trim();
    if (!input) {
      alert("Please enter at least one word!");
      return;
    }
    const words = input.split(",").map(w => w.trim()).filter(Boolean);
    setMode("words");
    setWords(words);
    debugStore();
    go("/map");
  });

  // Words + Pictures
  function addWordPicturePair() {
    const wrapper = document.createElement("div");
    wrapper.className = "pair";
    wrapper.innerHTML = `
      <input type="text" placeholder="Enter word">
      <input type="file" accept="image/*">
      <button class="remove-pair action-button">Remove</button>
    `;
    wrapper.querySelector(".remove-pair").addEventListener("click", () => {
      wrapper.remove();
    });
    pairsContainer.appendChild(wrapper);
  }

  root.querySelector("#add-pair").addEventListener("click", addWordPicturePair);

  root.querySelector("#save-words-pictures").addEventListener("click", () => {
    const pairs = [];
    root.querySelectorAll("#pairs-container .pair").forEach(pairEl => {
      const word = pairEl.querySelector("input[type=text]").value.trim();
      const file = pairEl.querySelector("input[type=file]").files[0];
      if (word && file) {
        pairs.push({ word, image: file });
      }
    });
    if (pairs.length === 0) {
      alert("Please add at least one word + picture pair!");
      return;
    }
    setMode("words-pictures");
    setWordPictures(pairs);
    debugStore();
    go("/map");
  });

  // Pictures Only
  function addPictureField() {
    const wrapper = document.createElement("div");
    wrapper.className = "picture-field";
    wrapper.innerHTML = `
      <input type="file" accept="image/*">
      <button class="remove-picture action-button">Remove</button>
    `;
    wrapper.querySelector(".remove-picture").addEventListener("click", () => {
      wrapper.remove();
    });
    picturesContainer.appendChild(wrapper);
  }

  root.querySelector("#add-picture").addEventListener("click", addPictureField);

  root.querySelector("#save-pictures").addEventListener("click", () => {
    const pictures = [];
    root.querySelectorAll("#pictures-container input[type=file]").forEach(input => {
      if (input.files[0]) {
        pictures.push(input.files[0]);
      }
    });
    if (pictures.length === 0) {
      alert("Please upload at least one picture!");
      return;
    }
    setMode("pictures");
    setPictures(pictures);
    debugStore();
    go("/map");
  });
}

export function unmount() {}
