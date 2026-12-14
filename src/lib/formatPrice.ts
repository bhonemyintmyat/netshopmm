/** Format a Kyat amount the way the shop quotes it: `5,000 Ks`. */
export function formatPrice(priceKs: number): string {
  return `${priceKs.toLocaleString("en-US")} Ks`;
}
