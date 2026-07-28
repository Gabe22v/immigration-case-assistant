import type { ComponentType } from "react";
import {
  CalendarClock,
  FileText,
  ListChecks,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

import { Label } from "@/components/ui/label";
import type { ImmigrationCaseResult } from "@/types/immigration";

interface ImmigrationCaseResultProps {
  result: ImmigrationCaseResult;
}

function ListSection({
  icon: Icon,
  label,
  items,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  items: string[];
}) {
  return (
    <div className="rounded-lg border border-border bg-background px-4 py-3">
      <div className="mb-2 flex items-center gap-2">
        <Icon className="size-4 text-muted-foreground" />
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">None found</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-foreground"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function TextSection({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 px-4 py-3">
      <div className="mb-2 flex items-center gap-2">
        <Icon className="size-4 text-muted-foreground" />
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
      </div>
      <p className="text-sm leading-relaxed text-foreground">{value}</p>
    </div>
  );
}

export function ImmigrationCaseResultView({
  result,
}: ImmigrationCaseResultProps) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <Label>Case briefing</Label>
        <p className="text-sm text-muted-foreground">
          Structured, client-ready information from the case materials.
        </p>
      </div>

      <TextSection icon={Sparkles} label="Summary" value={result.summary} />

      <div className="grid gap-3 sm:grid-cols-1">
        <ListSection
          icon={CalendarClock}
          label="Deadlines"
          items={result.deadlines}
        />
        <ListSection
          icon={FileText}
          label="Requested Documents"
          items={result.requestedDocuments}
        />
        <ListSection
          icon={ListChecks}
          label="Next Steps"
          items={result.nextSteps}
        />
      </div>

      <TextSection
        icon={Sparkles}
        label="Client-Friendly Explanation"
        value={result.clientFriendlyExplanation}
      />

      <TextSection
        icon={MessageSquareText}
        label="Draft SMS"
        value={result.draftSms}
      />

      <details className="rounded-lg border border-border bg-card px-4 py-3">
        <summary className="cursor-pointer text-sm font-medium text-foreground">
          View raw JSON
        </summary>
        <pre className="mt-3 overflow-x-auto rounded-md bg-muted/40 p-3 text-xs leading-relaxed text-foreground">
          {JSON.stringify(result, null, 2)}
        </pre>
      </details>
    </section>
  );
}
