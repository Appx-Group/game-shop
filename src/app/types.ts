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
        message: string;
        error: string;
        statusCode: number;
        path: string;
        method: string;
    };
};

export type { TParamsSlug, TParamsId, TResponse };
