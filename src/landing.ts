import { rain } from "./rain.ts";

const turnMs = 2600;

function rotate(words: readonly HTMLElement[]): void {
  let shown = 0;
  for (const word of words) {
    word.addEventListener("transitionend", (event) => {
      if (event.propertyName !== "opacity" || word.classList.contains("on")) return;
      shown = (shown + 1) % words.length;
      words[shown]?.classList.add("on");
    });
  }
  setInterval(() => words[shown]?.classList.remove("on"), turnMs);
}

const words = [...document.querySelectorAll<HTMLElement>(".words > span")];
const canvas = document.querySelector("canvas");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  rotate(words);
  if (canvas !== null) rain(canvas, [...document.querySelectorAll("h1, p, a, .logo")]);
}
