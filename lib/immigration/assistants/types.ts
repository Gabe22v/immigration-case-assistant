import type { ImmigrationCaseResult } from "@/types/immigration";

/**
 * Contract for any immigration assistant backend (mock, OpenAI, Anthropic, etc.).
 *
 * Each provider implements the same interface so the rest of the app
 * does not need to change when you swap implementations.
 */
export interface ImmigrationAssistant {
  assist(input: {
    attorneyEmail: string;
    uscisNotice: string;
    clientQuestion: string;
  }): Promise<ImmigrationCaseResult>;
}
