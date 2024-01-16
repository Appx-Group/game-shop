"use client";
import { isClient } from "@/utils";

export function useLocalStorage() {
    const getLocal = <T>(key: string): T | null => {
        if (!isClient()) return null;

        const localValue = localStorage.getItem(key);

        if (localValue) return JSON.parse(localValue);
        else return null;
    };

    const setLocal = <T>(key: string, value: T) => {
        if (!isClient()) return;

        localStorage.setItem(key, JSON.stringify(value));
    };

    const updateLocal = <T>(key: string, newValue: T) => {
        if (!isClient()) return;

        localStorage.setItem(key, JSON.stringify(newValue));
    };

    const removeLocal = (key: string) => {
        if (!isClient()) return;

        localStorage.removeItem(key);
    };

    return { getLocal, setLocal, updateLocal, removeLocal };
}
