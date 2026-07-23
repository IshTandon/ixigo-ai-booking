export function formatINR(amount: number): string {
  const formatted = amount.toLocaleString('en-IN');
  return `₹${formatted}`;
}
