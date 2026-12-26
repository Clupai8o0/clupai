import { type NextRequest, NextResponse } from "next/server";
import { asksFirst } from "@/lib/consent-region";

// The answer depends on who is asking, so it is never prerendered or cached.
export const dynamic = "force-dynamic";

// Tells the cookie prompt (src/lib/consent.ts) whether this visitor has to be asked first.
// Vercel sets the country header from the visitor's IP address. We don't store either.
export function GET(request: NextRequest)
{
  const ask = asksFirst(request.headers.get("x-vercel-ip-country"));
  return NextResponse.json({ ask }, { headers: { "Cache-Control": "private, no-store" } });
}
