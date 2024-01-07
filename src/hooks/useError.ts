export function useError() {
    const logError = (error: Error) => {
        console.log(error);
    };

    return { logError };
}
