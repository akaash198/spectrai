import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const company = String(body.company || "").trim();
  const useCase = String(body.useCase || "").trim();

  if (!name || !email || !company || !useCase) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid work email." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: `Thanks ${name}. Your demo request for ${company} is queued for review.`,
  });
}
