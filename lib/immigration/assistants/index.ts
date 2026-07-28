import { createMockImmigrationAssistant } from "@/lib/immigration/assistants/mock-assistant";
import type { ImmigrationAssistant } from "@/lib/immigration/assistants/types";

/**
 * Provider selection lives here so UI and API routes stay unchanged when
 * switching between mock, OpenAI, Anthropic, or other assistant backends.
 *
 * For now, always use mock. Real providers can be wired in later via env vars.
 */
function createImmigrationAssistant(): ImmigrationAssistant {
  const provider = process.env.IMMIGRATION_ASSISTANT?.toLowerCase();

  if (provider === "openai") {
    throw new Error(
      "OpenAI immigration assistant is not implemented yet. Remove IMMIGRATION_ASSISTANT=openai or add an OpenAI provider.",
    );
  }

  if (provider === "anthropic") {
    throw new Error(
      "Anthropic immigration assistant is not implemented yet. Remove IMMIGRATION_ASSISTANT=anthropic or add an Anthropic provider.",
    );
  }

  return createMockImmigrationAssistant();
}

const assistant = createImmigrationAssistant();

/** Converts case materials into structured client-ready fields. */
export async function assistImmigrationCase(input: {
  attorneyEmail: string;
  uscisNotice: string;
  clientQuestion: string;
}) {
  return assistant.assist(input);
}
