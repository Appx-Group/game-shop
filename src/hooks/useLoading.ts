"use client";
import { useState } from "react";

export function useLoading() {
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const startLoad = () => {
        setIsLoading(true);
    };

    const stopLoad = () => {
        setIsLoading(false);
    };

    return { isLoading, startLoad, stopLoad };
}
