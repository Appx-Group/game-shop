import { baseUrl } from "./urls";

export function generateUrl(url: string) {
    return `${baseUrl}/${url}`;
}
