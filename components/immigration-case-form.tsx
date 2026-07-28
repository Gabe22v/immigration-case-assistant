"use client";

import { useState } from "react";
import { Loader2, Scale } from "lucide-react";

import { ImmigrationCaseResultView } from "@/components/immigration-case-result";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type {
  ApiErrorResponse,
  AssistCaseResponse,
  ImmigrationCaseResult,
} from "@/types/immigration";

const EXAMPLE_ATTORNEY_EMAIL = `The I-130 has been approved.
Please ask the client to submit a copy of the beneficiary's passport before August 15.`;

const EXAMPLE_USCIS_NOTICE = `Case Approved.
Priority Date:
January 8, 2025.`;

const EXAMPLE_CLIENT_QUESTION = `When will I receive my green card?`;

export function ImmigrationCaseForm() {
  const [attorneyEmail, setAttorneyEmail] = useState(EXAMPLE_ATTORNEY_EMAIL);
  const [uscisNotice, setUscisNotice] = useState(EXAMPLE_USCIS_NOTICE);
  const [clientQuestion, setClientQuestion] = useState(
    EXAMPLE_CLIENT_QUESTION,
  );
  const [result, setResult] = useState<ImmigrationCaseResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isAssisting, setIsAssisting] = useState(false);

  async function handleAssist() {
    setError(null);
    setIsAssisting(true);

    try {
      const response = await fetch("/api/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attorneyEmail,
          uscisNotice,
          clientQuestion,
        }),
      });

      const data = (await response.json()) as
        | AssistCaseResponse
        | ApiErrorResponse;

      if (!response.ok) {
        const apiError = data as ApiErrorResponse;
        throw new Error(apiError.error ?? "Something went wrong.");
      }

      const success = data as AssistCaseResponse;
      setResult(success.result);
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsAssisting(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="space-y-6">
        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="attorney-email">Attorney Email</Label>
            <p className="text-sm text-muted-foreground">
              Paste the attorney&apos;s note or email about the case.
            </p>
          </div>
          <textarea
            id="attorney-email"
            value={attorneyEmail}
            onChange={(event) => {
              setAttorneyEmail(event.target.value);
              setError(null);
            }}
            rows={5}
            placeholder="Paste the attorney email here..."
            className="w-full resize-y rounded-lg border border-input bg-card px-4 py-3 text-sm leading-relaxed text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="uscis-notice">USCIS Notice</Label>
            <p className="text-sm text-muted-foreground">
              Paste the relevant text from the USCIS notice.
            </p>
          </div>
          <textarea
            id="uscis-notice"
            value={uscisNotice}
            onChange={(event) => {
              setUscisNotice(event.target.value);
              setError(null);
            }}
            rows={5}
            placeholder="Paste the USCIS notice here..."
            className="w-full resize-y rounded-lg border border-input bg-card px-4 py-3 text-sm leading-relaxed text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="client-question">Client Question</Label>
            <p className="text-sm text-muted-foreground">
              Enter the question the client asked the firm.
            </p>
          </div>
          <textarea
            id="client-question"
            value={clientQuestion}
            onChange={(event) => {
              setClientQuestion(event.target.value);
              setError(null);
            }}
            rows={3}
            placeholder="Paste the client question here..."
            className="w-full resize-y rounded-lg border border-input bg-card px-4 py-3 text-sm leading-relaxed text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div className="flex justify-end">
          <Button
            type="button"
            size="lg"
            onClick={handleAssist}
            disabled={isAssisting}
          >
            {isAssisting ? (
              <>
                <Loader2 className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Scale />
                Generate Case Briefing
              </>
            )}
          </Button>
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {result && <ImmigrationCaseResultView result={result} />}
    </div>
  );
}
