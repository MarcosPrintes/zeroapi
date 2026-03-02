export interface ApiSuccessResponse<T> {
  requestId: string;
  message: string;
  code: string;
  data: T;
}

export interface ApiErrorResponse {
  requestId: string;
  message: string;
  code: string;
  data: null;
}
