import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { authConfig, portalPath, portalRole, type PortalRole } from "./config";

export async function authClient() {
  // Supabase reads time internally; exclude it from runtime prerendering too.
  await io();
  // Always defer account UI to request time, including unconfigured previews.
  const jar = await cookies();
  const config = authConfig();
  if (!config) return null;
  return createServerClient(config.url, config.key, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll(values) {
        // Server components cannot write cookies; Proxy refreshes those sessions.
        try { values.forEach(({ name, value, options }) => jar.set(name, value, options)); }
        catch { /* Read-only during server rendering. */ }
      },
    },
  });
}

export async function requirePortal(role: PortalRole) {
  const client = await authClient();
  if (!client) redirect(portalPath(role));
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect(portalPath(role));
  const actual = portalRole(user);
  if (!actual) redirect(`${portalPath(role)}?access=denied`);
  if (actual !== role) redirect(`${portalPath(actual)}/dashboard`);
  return user;
}
