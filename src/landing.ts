import { rain } from "./rain.ts";

const turnMs = 2600;

function fadeMs(word: HTMLElement | undefined): number {
  return word === undefined ? 0 : parseFloat(getComputedStyle(word).transitionDuration) * 1000;
}

function rotate(words: readonly HTMLElement[]): void {
  let shown = 0;
  const show = (): void => words.forEach((word, index) => word.classList.toggle("on", index === shown));
  setInterval(() => {
    words.forEach((word) => word.classList.remove("on"));
    shown = (shown + 1) % words.length;
    setTimeout(show, fadeMs(words[0]));
  }, turnMs);
}

const words = [...document.querySelectorAll<HTMLElement>(".words > span")];
const canvas = document.querySelector("canvas");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  rotate(words);
  if (canvas !== null) rain(canvas, [...document.querySelectorAll("h1, p, a, .logo")]);
}
