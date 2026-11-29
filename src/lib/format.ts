const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
/** ₹12,34,567 (Indian digit grouping) */
export const rupees = (n: number) => `₹${inr.format(Math.round(n))}`;
