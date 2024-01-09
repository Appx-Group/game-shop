export function formatConfirmEmail(email: string) {
    const user = email.split("@")[0];
    const domain = email.split("@")[1];

    return `${user.slice(0, 2)}${user
        .slice(2, user.length - 1)
        .replace(/./g, "*")}${user[user.length - 1]}@${domain}`;
}
