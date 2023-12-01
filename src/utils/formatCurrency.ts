export function formatCurrency(price: number): string {
    const formatter = Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 3,
    });

    return formatter.format(price);
}
