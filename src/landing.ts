const showMs = 3000;

function rotate(word: HTMLElement): void {
  const words = (word.dataset["words"] ?? "").split(" ");
  let shown = 0;
  word.addEventListener("transitionend", () => {
    if (!word.classList.contains("is-hidden")) return;
    shown = (shown + 1) % words.length;
    word.textContent = words[shown] ?? "";
    word.classList.remove("is-hidden");
  });
  setInterval(() => word.classList.add("is-hidden"), showMs);
}

const word = document.querySelector<HTMLElement>(".word");
if (word !== null && !matchMedia("(prefers-reduced-motion: reduce)").matches) rotate(word);
