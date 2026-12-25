import type { SupabaseClient } from "@supabase/supabase-js"

// Anyone can sign up with any email, so an account only proves it owns that
// email once the person has clicked the link we sent there.
export async function isVerified(supabase: SupabaseClient, userId: string) {
  const { data } = await supabase.from("profiles").select("verified").eq("id", userId).maybeSingle()
  return data?.verified === true
}
