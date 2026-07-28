import { ImmigrationCaseForm } from "@/components/immigration-case-form";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-2 px-6 py-8">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Law Firm Tools
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Immigration Case Assistant
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground">
            Turn attorney notes, USCIS notices, and client questions into a
            clear case briefing — summary, deadlines, documents, next steps, and
            a draft SMS. Uses a mock assistant for now.
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">
        <ImmigrationCaseForm />
      </main>
    </div>
  );
}
