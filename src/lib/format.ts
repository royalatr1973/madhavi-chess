import { currencies, type Currency } from "./site";

export function formatPrice(amount: number | null, currency: Currency) {
  if (amount == null) return null;
  const symbol = currencies.find((c) => c.id === currency)?.symbol ?? "";
  return `${symbol}${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}
