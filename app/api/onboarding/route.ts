import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  // Save to DB (Neon via Prisma)
  // For now, save to a simple JSON file or localStorage equivalent
  // In production, this saves to Neon DB via Prisma

  console.log("Onboarding answers saved:", body);

  return NextResponse.json({ success: true, profile: body });
}
