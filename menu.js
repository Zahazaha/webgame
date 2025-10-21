import { go } from "../router.js";

export function render() {
  return `
    <main>
      <header>
        <h1>Main Menu</h1>
      </header>
      <section class="menu-buttons">
        <nav>
          <button data-route="/setup">Story Mode</button>
          <button data-route="/minigames">Mini Games</button>
          <button data-route="/settings">Settings</button>
        </nav>
      </section>
    </main>
  `;
}

export function mount(root) {
  root.querySelectorAll("button[data-route]").forEach(btn => {
    btn.addEventListener("click", () => {
      go(btn.dataset.route);
    });
  });
}

export function unmount() {}
