export type SuccessResponse<T> = {
    success: true;
    data: T;
    key?: string; // i18n translation key
    meta?: Record<string, unknown>;
};

export type ErrorResponse = {
    success: false;
    error: {
        key: string; // i18n translation key
        code?: string | number;
        details?: unknown;
    };
};

export function ok<T>(data: T, key?: string, meta?: Record<string, unknown>): SuccessResponse<T> {
    return { success: true, data, key, meta };
}

export function created<T>(data: T, key?: string, meta?: Record<string, unknown>): SuccessResponse<T> {
    return { success: true, data, key, meta };
}

export function fail(key: string, code?: string | number, details?: unknown): ErrorResponse {
    return { success: false, error: { key, code, details } };
}


