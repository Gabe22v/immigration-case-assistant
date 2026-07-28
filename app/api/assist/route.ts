import { NextResponse } from "next/server";

import { assistCase } from "@/lib/immigration/assist-case";
import { ValidationError } from "@/lib/immigration/errors";
import type {
  ApiErrorResponse,
  AssistCaseResponse,
} from "@/types/immigration";

function readStringField(body: unknown, field: string): string {
  if (
    typeof body === "object" &&
    body !== null &&
    field in body &&
    typeof (body as Record<string, unknown>)[field] === "string"
  ) {
    return (body as Record<string, string>)[field];
  }

  return "";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ApiErrorResponse>(
      { error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const attorneyEmail = readStringField(body, "attorneyEmail");
  const uscisNotice = readStringField(body, "uscisNotice");
  const clientQuestion = readStringField(body, "clientQuestion");

  try {
    const result = await assistCase({
      attorneyEmail,
      uscisNotice,
      clientQuestion,
    });
    return NextResponse.json<AssistCaseResponse>(result);
  } catch (error) {
    if (error instanceof ValidationError) {
      return NextResponse.json<ApiErrorResponse>(
        { error: error.message },
        { status: 400 },
      );
    }

    const message =
      error instanceof Error
        ? error.message
        : "Failed to generate case briefing.";
    return NextResponse.json<ApiErrorResponse>(
      { error: message },
      { status: 500 },
    );
  }
}
