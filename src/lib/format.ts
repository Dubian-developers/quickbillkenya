export function formatKES(amount: number): string {
  return `KES ${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
