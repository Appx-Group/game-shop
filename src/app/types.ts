import type { ReactNode } from "react";

type TParamsSlug = {
    params: {
        slug: string;
    };
};

type TParamsId = {
    params: {
        id: number;
    };
};

type TResponse<TData> = {
    success: boolean;
    data: TData | null;
    timestamp: string;
    error: {
        message: string | string[];
        error: string;
        statusCode: number;
        path: string;
        method: string;
    };
};

interface RootLayoutProps {
    children: ReactNode;
}

interface ErrorPageProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export type {
    TParamsSlug,
    TParamsId,
    TResponse,
    RootLayoutProps,
    ErrorPageProps,
};
