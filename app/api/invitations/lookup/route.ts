import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

type LookupPayload = {
  invitationCode?: unknown;
};

function hashInvitationCode(code: string): string {
  return createHash("sha256").update(code, "utf8").digest("hex");
}

/**
 * Resolves a high-entropy private household invitation code.
 * The raw code is never stored in the database.
 *
 * This endpoint deliberately returns only guest-facing invitation details.
 * Add edge/server rate limiting before public production launch.
 */
export async function POST(request: Request) {
  let payload: LookupPayload;

  try {
    payload = (await request.json()) as LookupPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (
    typeof payload.invitationCode !== "string" ||
    payload.invitationCode.length < 32 ||
    payload.invitationCode.length > 256 ||
    !/^[A-Za-z0-9_-]+$/.test(payload.invitationCode)
  ) {
    return NextResponse.json({ error: "Invalid invitation code." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdminClient();
    const codeHash = hashInvitationCode(payload.invitationCode);

    const { data: access, error: accessError } = await supabase
      .from("invitation_access")
      .select("household_id, expires_at")
      .eq("access_code_hash", codeHash)
      .maybeSingle();

    if (accessError) {
      console.error("Invitation lookup failed:", accessError.message);
      return NextResponse.json({ error: "Unable to verify invitation." }, { status: 500 });
    }

    if (!access || (access.expires_at && new Date(access.expires_at).getTime() <= Date.now())) {
      return NextResponse.json({ error: "Invitation not found or expired." }, { status: 404 });
    }

    const { data: household, error: householdError } = await supabase
      .from("households")
      .select("id, household_name, preferred_language, event_id")
      .eq("id", access.household_id)
      .maybeSingle();

    if (householdError || !household) {
      console.error("Invitation household lookup failed:", householdError?.message);
      return NextResponse.json({ error: "Unable to load invitation." }, { status: 500 });
    }

    const [{ data: guests, error: guestsError }, { data: event, error: eventError }] =
      await Promise.all([
        supabase
          .from("guests")
          .select("id, first_name, last_name, is_household_representative, attendance")
          .eq("household_id", household.id)
          .order("created_at", { ascending: true }),
        supabase
          .from("wedding_events")
          .select("couple_display_name, event_date, venue_name, venue_address, rsvp_deadline, default_language")
          .eq("id", household.event_id)
          .maybeSingle()
      ]);

    if (guestsError || eventError) {
      console.error("Invitation details lookup failed:", guestsError?.message ?? eventError?.message);
      return NextResponse.json({ error: "Unable to load invitation details." }, { status: 500 });
    }

    return NextResponse.json({
      household: {
        id: household.id,
        name: household.household_name,
        language: household.preferred_language
      },
      guests: guests ?? [],
      event: event ?? null
    });
  } catch (error) {
    console.error("Invitation lookup configuration error:", error);
    return NextResponse.json({ error: "Invitation service is not configured." }, { status: 503 });
  }
}
