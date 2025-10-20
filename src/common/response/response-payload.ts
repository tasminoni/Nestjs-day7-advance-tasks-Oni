export interface ResponsePayload<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: Record<string, unknown>;
}

export function ok<T>(data: T, message?: string, meta?: Record<string, unknown>): ResponsePayload<T> {
  return { success: true, message, data, meta };
}

export function fail(message: string, meta?: Record<string, unknown>): ResponsePayload<null> {
  return { success: false, message, data: null, meta };
}


