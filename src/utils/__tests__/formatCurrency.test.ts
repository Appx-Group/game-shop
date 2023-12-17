import { formatCurrency } from "../formatCurrency";

describe("formatCurrency", () => {
    it("should format currency correctly", () => {
        const price = 100;
        const formattedPrice = formatCurrency(price);
        expect(formattedPrice).toBe("$100.00");
    });
});
