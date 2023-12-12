import { generateUrl } from "@/utils";

const GET = async (url: string, init?: RequestInit) =>
    await fetch(generateUrl(url), init);

const POST = async <T>(
    url: string,
    body: T,
    headers?: HeadersInit,
    init?: RequestInit
) =>
    await fetch(generateUrl(url), {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        ...init,
    });

export { GET, POST };
