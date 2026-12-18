import { type NextRequest, NextResponse } from "next/server";
import { authClient } from "@/lib/auth/server";
export async function GET(request: NextRequest) {
  const token_hash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");
  const client = await authClient();
  if (client && token_hash && (type === "recovery" || type === "invite")) {
    const { error } = await client.auth.verifyOtp({ token_hash, type });
    if (!error) return NextResponse.redirect(new URL("/auth/update-password", request.url));
  }
  return NextResponse.redirect(new URL("/auth/link-error", request.url));
}
