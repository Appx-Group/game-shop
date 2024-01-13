import { useEffect } from "react";

export function useError() {
    const logError = (error: Error) => {
        useEffect(() => {
            console.log(error);
        }, [error]);
    };

    return { logError };
}
