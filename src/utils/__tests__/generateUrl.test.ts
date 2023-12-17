import { baseUrl } from "../urls";
import { generateUrl } from "../generateUrl";

describe("generateUrl", () => {
    it("should generate url correctly", () => {
        const url = generateUrl("games");
        expect(url).toBe(`${baseUrl}/games`);
    });
});
