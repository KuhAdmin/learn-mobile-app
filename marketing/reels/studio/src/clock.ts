// Pure countdown maths for the top-right stopwatch (Countdown.tsx).

/** Whole seconds left, counting down to 0 at frame `end`. */
export const secondsLeft = (frame: number, end: number, fps: number) => Math.max(0, Math.ceil((end - frame) / fps));

/** Share of the ring still filled: 1 at the start, 0 at `end`. */
export const ringLeft = (frame: number, end: number) => (end <= 0 ? 0 : Math.min(1, Math.max(0, (end - frame) / end)));
