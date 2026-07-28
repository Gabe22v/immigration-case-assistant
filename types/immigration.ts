/**
 * Shared types for the immigration case assistant feature.
 *
 * These types are imported by both the UI (client) and API route (server),
 * so the request/response contract stays in sync across layers.
 */

/** Structured case briefing returned by an immigration assistant. */
export interface ImmigrationCaseResult {
  summary: string;
  deadlines: string[];
  requestedDocuments: string[];
  nextSteps: string[];
  clientFriendlyExplanation: string;
  draftSms: string;
}

/** Successful API response shape. */
export interface AssistCaseResponse {
  result: ImmigrationCaseResult;
}

/** Error API response shape. */
export interface ApiErrorResponse {
  error: string;
}
