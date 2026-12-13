import { NextResponse } from "next/server";
import { fetchReflectorRates } from "@/lib/reflector";

export const revalidate = 60;

export async function GET() {
  const snapshot = await fetchReflectorRates();
  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
