import type { ImmigrationCaseResult } from "@/types/immigration";
import type { ImmigrationAssistant } from "@/lib/immigration/assistants/types";

const DEFAULT_RESULT: ImmigrationCaseResult = {
  summary:
    "The I-130 petition has been approved and USCIS has acknowledged the case.",
  deadlines: ["Submit beneficiary passport before August 15"],
  requestedDocuments: ["Beneficiary passport"],
  nextSteps: [
    "Submit the requested passport copy",
    "Wait for further USCIS processing",
  ],
  clientFriendlyExplanation:
    "Your petition has been approved. The next step is submitting the requested passport copy before the deadline.",
  draftSms:
    "Good news! Your I-130 petition has been approved. Please send us a copy of the beneficiary's passport before August 15. Contact us if you have questions.",
};

/** Simulates network + processing latency so the UI feels realistic. */
const MOCK_DELAY_MS = 800;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Mock immigration assistant for local development and learning.
 *
 * It ignores input contents for now and returns predictable sample data.
 * Later, you can swap in a real AI provider without changing callers.
 */
export function createMockImmigrationAssistant(): ImmigrationAssistant {
  return {
    async assist(_input: {
      attorneyEmail: string;
      uscisNotice: string;
      clientQuestion: string;
    }): Promise<ImmigrationCaseResult> {
      await sleep(MOCK_DELAY_MS);
      return {
        ...DEFAULT_RESULT,
        deadlines: [...DEFAULT_RESULT.deadlines],
        requestedDocuments: [...DEFAULT_RESULT.requestedDocuments],
        nextSteps: [...DEFAULT_RESULT.nextSteps],
      };
    },
  };
}
