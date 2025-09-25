export interface ApiResponse<T> {
  status: number;
  error: string | null;
  success: string;
  data: T;
  timestamp: string;
}
