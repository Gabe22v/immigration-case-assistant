import { ValidationError } from "@/lib/immigration/errors";

export interface ImmigrationCaseInput {
  attorneyEmail: string;
  uscisNotice: string;
  clientQuestion: string;
}

export interface ValidatedImmigrationCaseInput {
  attorneyEmail: string;
  uscisNotice: string;
  clientQuestion: string;
}

/**
 * Validates case inputs before assistance.
 * Returns trimmed fields so callers always work with clean input.
 */
export function validateImmigrationInput(
  input: ImmigrationCaseInput,
): ValidatedImmigrationCaseInput {
  const attorneyEmail = input.attorneyEmail.trim();
  const uscisNotice = input.uscisNotice.trim();
  const clientQuestion = input.clientQuestion.trim();

  if (!attorneyEmail) {
    throw new ValidationError(
      "Please paste the attorney email before generating a case briefing.",
    );
  }

  if (!uscisNotice) {
    throw new ValidationError(
      "Please paste the USCIS notice before generating a case briefing.",
    );
  }

  if (!clientQuestion) {
    throw new ValidationError(
      "Please enter the client question before generating a case briefing.",
    );
  }

  return { attorneyEmail, uscisNotice, clientQuestion };
}
