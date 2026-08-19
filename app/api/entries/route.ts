import { NextResponse } from "next/server";
import { addEntry, listEntries } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ entries: listEntries() });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { author, message } = (body ?? {}) as {
    author?: unknown;
    message?: unknown;
  };

  if (typeof message !== "string" || message.trim().length === 0) {
    return NextResponse.json(
      { error: "A non-empty 'message' is required." },
      { status: 400 }
    );
  }

  const entry = addEntry({
    author: typeof author === "string" ? author : "Anonymous",
    message,
  });

  return NextResponse.json({ entry }, { status: 201 });
}
