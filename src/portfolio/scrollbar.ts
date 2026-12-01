const inset = 6;
const leastThumb = 40;

export type Place = { readonly top: number; readonly height: number };

export function thumbPlace(scrollTop: number, scrollHeight: number, clientHeight: number, track: number): Place {
  const room = Math.max(0, track - 2 * inset);
  const height = Math.max(Math.min(leastThumb, room), room * Math.min(1, clientHeight / Math.max(1, scrollHeight)));
  const travel = scrollHeight - clientHeight;
  return { top: inset + (travel > 0 ? ((room - height) * scrollTop) / travel : 0), height };
}

function place(list: HTMLElement, track: HTMLElement, thumb: HTMLElement): void {
  const { top, height } = thumbPlace(list.scrollTop, list.scrollHeight, list.clientHeight, track.clientHeight);
  thumb.style.top = `${top}px`;
  thumb.style.height = `${height}px`;
}

function scrollPerPixel(list: HTMLElement, track: HTMLElement, thumb: HTMLElement): number {
  const room = track.clientHeight - 2 * inset - thumb.offsetHeight;
  return room > 0 ? (list.scrollHeight - list.clientHeight) / room : 0;
}

function dragThumb(list: HTMLElement, track: HTMLElement, thumb: HTMLElement): void {
  thumb.addEventListener("pointerdown", (down) => {
    down.preventDefault();
    thumb.setPointerCapture(down.pointerId);
    const [from, start, rate] = [down.clientY, list.scrollTop, scrollPerPixel(list, track, thumb)];
    const move = (moved: PointerEvent) => {
      list.scrollTop = start + (moved.clientY - from) * rate;
    };
    thumb.addEventListener("pointermove", move);
    thumb.addEventListener("lostpointercapture", () => thumb.removeEventListener("pointermove", move), { once: true });
  });
}

function pageOnTrack(list: HTMLElement, track: HTMLElement, thumb: HTMLElement): void {
  track.addEventListener("pointerdown", (down) => {
    if (down.target !== track) return;
    const below = down.clientY > thumb.getBoundingClientRect().bottom;
    list.scrollBy({ top: (below ? 1 : -1) * list.clientHeight });
  });
}

export function attachScrollbar(list: HTMLElement, track: HTMLElement, thumb: HTMLElement): void {
  const update = () => place(list, track, thumb);
  list.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(list);
  new MutationObserver(update).observe(list, { childList: true });
  dragThumb(list, track, thumb);
  pageOnTrack(list, track, thumb);
  update();
}
