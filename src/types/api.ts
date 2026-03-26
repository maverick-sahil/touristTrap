export type ApiError = 'timeout' | 'network' | 'quota' | 'unknown';

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: ApiError };
