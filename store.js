// store.js

export const store = {
  mode: null,        // "words" | "words-pictures" | "pictures"
  words: [],         // ["apple", "dog"]
  wordPictures: [],  // [{ word: "apple", image: File }]
  pictures: [],      // [File, File, File]
  progress: {}       // например { snow: { stage1: true, stage2: false } }
};

// ====== внутренние функции ======

// сохранить текущее состояние в localStorage
function saveStore() {
  // ⚠️ Файлы (File) нельзя сохранять в localStorage, поэтому сохраняем только названия
  const safeStore = {
    ...store,
    wordPictures: store.wordPictures.map(p => ({ word: p.word, imageName: p.image?.name })),
    pictures: store.pictures.map(p => p.name || null)
  };

  localStorage.setItem("gameStore", JSON.stringify(safeStore));
}

// загрузить состояние из localStorage
export function loadStore() {
  const data = localStorage.getItem("gameStore");
  if (data) {
    try {
      const parsed = JSON.parse(data);
      Object.assign(store, parsed);
    } catch (e) {
      console.error("Failed to parse store:", e);
    }
  }
}

// ====== функции изменения ======

export function setMode(mode) {
  store.mode = mode;
  saveStore();
}

export function setWords(words) {
  store.words = words;
  saveStore();
}

export function setWordPictures(pairs) {
  store.wordPictures = pairs;
  saveStore();
}

export function setPictures(pictures) {
  store.pictures = pictures;
  saveStore();
}

export function setProgress(kingdom, stage, value) {
  if (!store.progress[kingdom]) {
    store.progress[kingdom] = {};
  }
  store.progress[kingdom][stage] = value;
  saveStore();
}

// сбросить полностью
export function resetStore() {
  store.mode = null;
  store.words = [];
  store.wordPictures = [];
  store.pictures = [];
  store.progress = {};
  saveStore();
}

// для отладки
export function debugStore() {
  console.log("Current store:", JSON.stringify(store, null, 2));
}
