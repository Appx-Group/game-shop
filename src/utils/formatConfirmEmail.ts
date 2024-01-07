export function formatConfirmEmail(email: string) {
    return `${email?.slice(0, 2)}${email
        ?.slice(2, email.length - 11)
        .replace(/./g, "*")}${email?.slice(email.length - 11)}`;
}
