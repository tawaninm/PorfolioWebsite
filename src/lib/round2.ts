/** Two decimals. Server and browser differ in the last digits of sin/cos, which breaks hydration. */
export const round2 = (n: number) => Math.round(n * 100) / 100;
