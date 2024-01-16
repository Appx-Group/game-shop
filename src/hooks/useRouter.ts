"use client";
import {
    useRouter as useNextRouter,
    usePathname,
    useParams,
    useSearchParams,
} from "next/navigation";

import type { NavigateOptions } from "next/dist/shared/lib/app-router-context.shared-runtime";

export function useRouter() {
    const router = useNextRouter();
    const pathname = usePathname();

    const redirect = (url: string, options?: NavigateOptions) => {
        switch (url) {
            case "<back>":
                return router.back();
            default:
                return router.push(url, options);
        }
    };

    const reload = () => {
        window.location.reload();
    };

    return { router, redirect, reload, pathname };
}
