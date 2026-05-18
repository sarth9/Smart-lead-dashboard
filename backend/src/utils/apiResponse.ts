export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export const sendSuccessResponse = <T>(
  message: string,
  data?: T
): ApiResponse<T> => {
  const response: ApiResponse<T> = {
    success: true,
    message
  };

  if (data !== undefined) {
    response.data = data;
  }

  return response;
};