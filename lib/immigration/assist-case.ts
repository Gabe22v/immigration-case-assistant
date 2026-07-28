import { assistImmigrationCase } from "@/lib/immigration/assistants";
import {
  validateImmigrationInput,
  type ImmigrationCaseInput,
} from "@/lib/immigration/validate-immigration-input";
import type { ImmigrationCaseResult } from "@/types/immigration";

export type AssistCaseInput = ImmigrationCaseInput;

export interface AssistCaseResult {
  result: ImmigrationCaseResult;
}

/**
 * Application service for immigration case assistance.
 *
 * This layer validates input and delegates to the assistant provider.
 * Business logic stays here — not in the API route or UI.
 */
export async function assistCase(
  input: AssistCaseInput,
): Promise<AssistCaseResult> {
  const validated = validateImmigrationInput(input);
  const result = await assistImmigrationCase(validated);

  return { result };
}
