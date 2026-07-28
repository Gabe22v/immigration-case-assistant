/**
 * Thrown when immigration case input fails validation.
 * The API route maps this to a 400 response with a friendly message.
 */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}
