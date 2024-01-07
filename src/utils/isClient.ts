"use client";

export function isClient() {
    return typeof window !== "undefined";
}
