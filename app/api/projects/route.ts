import { NextResponse } from "next/server";
import { projects } from "@/lib/projects";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const kind = searchParams.get("kind");
  const data =
    kind === "side" || kind === "venture"
      ? projects.filter((p) => p.kind === kind)
      : projects;
  return NextResponse.json({ count: data.length, projects: data });
}
