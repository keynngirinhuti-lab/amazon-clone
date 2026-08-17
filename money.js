 export function formatPrice(cents) {
  return (`$${(Math.round(cents) / 100).toFixed(2)}`);
}