import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export const runtime = "nodejs";

type Message = {
  name: string;
  email: string;
  company?: string;
  message: string;
};

function messagesFilePath(): string {
  // Vercel serverless: project dir is read-only; /tmp is writable (ephemeral).
  if (process.env.VERCEL) {
    return path.join("/tmp", "portfolio-messages.json");
  }
  return path.join(process.cwd(), "data", "messages.json");
}

export async function POST(request: Request) {
  let body: Message;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "name, email and message are required" },
      { status: 400 },
    );
  }

  const entry = {
    id: crypto.randomUUID(),
    name,
    email,
    company: String(body.company ?? "").trim(),
    message,
    receivedAt: new Date().toISOString(),
  };

  const file = messagesFilePath();
  try {
    await mkdir(path.dirname(file), { recursive: true });
    let existing: unknown[] = [];
    try {
      existing = JSON.parse(await readFile(file, "utf-8"));
      if (!Array.isArray(existing)) existing = [];
    } catch {
      // first message or unreadable file
    }
    existing.push(entry);
    await writeFile(file, JSON.stringify(existing, null, 2));
  } catch (err) {
    console.error("[contact] persist failed:", err);
    // Still acknowledge receipt so the UI does not break in production.
  }

  return NextResponse.json({ ok: true, id: entry.id });
}
