import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "/dashboard";
  // Only same-site relative paths, never "//host" or absolute URLs.
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
    // Supabase only sends a code after it has accepted the link. The exchange fails when the link is opened in another
    // browser than the signup (typical after registering inside TikTok or Instagram): the address is confirmed,
    // only the automatic login is missing. A password reset does need the session, so it stays an error.
    if (next !== "/reset-password") return NextResponse.redirect(`${origin}/login?confirmed=1`);
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
