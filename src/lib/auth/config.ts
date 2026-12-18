export function authConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

export type PortalRole = "student" | "parent";

// Only administrators can edit app_metadata. Never authorize using user_metadata.
export function portalRole(user: { app_metadata: Record<string, unknown> }): PortalRole | null {
  const role = user.app_metadata.role;
  return role === "student" || role === "parent" ? role : null;
}

export function portalPath(role: PortalRole) {
  return role === "student" ? "/student" : "/parents";
}
