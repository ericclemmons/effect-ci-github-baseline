export const increment = (count: number, step = 1) => count + step;
export const decrement = (count: number, step = 1) => Math.max(0, count - step);
export const reset = () => 0;
