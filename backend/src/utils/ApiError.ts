// Custom error types.
//
// ApiError lets us throw errors with a specific HTTP status code.
// For example: throw new ApiError(404, 'Memory not found')
// The error-handling middleware will turn this into a proper JSON response.

export class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'ApiError';
  }
}
