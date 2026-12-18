import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { encodeReply } = createRequire(import.meta.url)("next/dist/compiled/react-server-dom-turbopack/client.node");
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServerClient } from "@supabase/ssr";

// Exercises the real production Next server against a local GoTrue test double.
// This does not replace verification against the connected Supabase project.
const users = new Map();
const json = (res, status, body) => { res.writeHead(status, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); };
const provider = createServer(async (req, res) => {
  let raw = ""; for await (const part of req) raw += part;
  const body = raw ? JSON.parse(raw) : {};
  const path = new URL(req.url, "http://localhost").pathname;
  if (path.endsWith("/token")) {
    if (body.password !== "correct-password") return json(res, 400, { error_code: "invalid_credentials", msg: "Invalid login credentials" });
    const user = users.get(body.email);
    if (!user) return json(res, 400, { error_code: "invalid_credentials", msg: "Invalid login credentials" });
    const lifetime = body.email.startsWith("expired") ? -120 : 3600;
    const payload = { sub: user.id, exp: Math.floor(Date.now()/1000)+lifetime, iat: Math.floor(Date.now()/1000), aud: "authenticated", role: "authenticated" };
    const token = [ { alg: "HS256", typ: "JWT" }, payload ].map(x => Buffer.from(JSON.stringify(x)).toString("base64url")).join(".")+".test-signature";
    return json(res, 200, { access_token: token, refresh_token: "test-refresh", expires_in: lifetime, token_type: "bearer", user });
  }
  if (path.endsWith("/user")) {
    try {
      const token = req.headers.authorization.split(" ")[1];
      const { sub } = JSON.parse(Buffer.from(token.split(".")[1], "base64url"));
      const user = [...users.values()].find(u => u.id === sub);
      return user ? json(res, 200, user) : json(res, 401, { msg: "Invalid user" });
    } catch { return json(res, 401, { msg: "Invalid session" }); }
  }
  if (path.endsWith("/recover")) return json(res, 200, {});
  if (path.endsWith("/logout")) return json(res, 200, {});
  if (path.endsWith("/verify")) return json(res, 403, { msg: "Token has expired" });
  return json(res, 404, { msg: "Unsupported test endpoint" });
});
provider.listen(0, "127.0.0.1"); await once(provider, "listening");
const providerUrl = `http://127.0.0.1:${provider.address().port}`;
const portServer = createServer(); portServer.listen(0, "127.0.0.1"); await once(portServer, "listening");
const port = portServer.address().port; await new Promise(resolve => portServer.close(resolve));
const origin = `http://localhost:${port}`;
let logs = "";
const app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
  env: { ...process.env, SUPABASE_URL: providerUrl, SUPABASE_PUBLISHABLE_KEY: "test-public-key", NEXT_PUBLIC_SUPABASE_URL: providerUrl, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "test-public-key", NEXT_PUBLIC_SITE_URL: origin },
  stdio: ["ignore", "pipe", "pipe"], windowsHide: true,
});
app.stdout.on("data", b => { logs += b; }); app.stderr.on("data", b => { logs += b; });
const manifest = JSON.parse(await readFile(".next/server/server-reference-manifest.json", "utf8"));
const actionId = name => Object.entries(manifest.node).find(([,v]) => v.exportedName === name)[0];
const request = (path, cookie = "", options = {}) => fetch(origin+path, { redirect: "manual", ...options, headers: { cookie, ...options.headers } });
async function action(name, path, fields, cookie = "") {
  const form = new FormData();
  for (const [key,value] of Object.entries(fields)) form.set(key, value);
  const body = await encodeReply([{}, form]);
  return request(path, cookie, { method: "POST", headers: { "Next-Action": actionId(name), Origin: origin }, body });
}
async function session(role, id = role) {
  const email = `${id}@example.test`;
  users.set(email, { id, email, app_metadata: role ? { role } : {}, user_metadata: { role: "parent" }, aud: "authenticated", created_at: new Date().toISOString() });
  let cookies = [];
  const client = createServerClient(providerUrl, "test-public-key", { cookies: { getAll: () => cookies, setAll: items => { cookies = items; } } });
  const { error } = await client.auth.signInWithPassword({ email, password: "correct-password" }); assert.equal(error, null);
  return cookies.map(({name,value}) => `${name}=${value}`).join("; ");
}
try {
  let ready = false;
  for (let i=0;i<80;i++) {
    try { await fetch(origin); ready = true; break; } catch { await new Promise(resolve => setTimeout(resolve, 250)); }
  }
  assert.ok(ready, "production server started");
  const student = await session("student"); const parent = await session("parent"); const noRole = await session(null, "no-role"); const expired = await session("student", "expired");
  const memberPage = await (await request("/a/members")).text();
  assert.ok(memberPage.includes("Account email") && !memberPage.includes("opening soon"), "existing Member Area opens working login");
  for (const [path, cookie, expected] of [
    ["/student/dashboard", "", "/student"], ["/parents/dashboard", "", "/parents"],
    ["/parents/dashboard", student, "/student/dashboard"], ["/student/dashboard", parent, "/parents/dashboard"],
    ["/parents/dashboard", noRole, "/parents?access=denied"],
    ["/student/dashboard", expired, "/student"],
  ]) {
    const response = await request(path, cookie); const html = await response.text();
    assert.ok(response.headers.get("location") === expected || html.includes(`NEXT_REDIRECT;replace;${expected};`), `redirect ${path} to ${expected}`);
    assert.ok(!html.includes("Signed in as"), "denied response contains no account data");
  }
  for (const [path, cookie, email] of [["/student/dashboard", student, "student@example.test"], ["/parents/dashboard", parent, "parent@example.test"]]) {
    const response = await request(path, cookie); const html = await response.text();
    assert.equal(response.status, 200); assert.ok(html.includes(email));
    assert.match(response.headers.get("cache-control"), /private|no-store/);
  }
  let result = await action("login", "/student", { role: "student", email: "student@example.test", password: "wrong" });
  assert.match(await result.text(), /Unable to sign in/);
  result = await action("login", "/parents", { role: "parent", email: "student@example.test", password: "correct-password" });
  assert.match(await result.text(), /does not have access/);
  result = await action("login", "/student", { role: "student", email: "student@example.test", password: "correct-password" });
  assert.match(result.headers.get("x-action-redirect") ?? "", /student\/dashboard/);
  assert.ok(result.headers.getSetCookie().some(c => c.includes("auth-token")), "successful login stores session cookie");
  result = await action("resetPassword", "/auth/forgot-password", { email: "unknown@example.test" });
  assert.match(await result.text(), /If an account exists/);
  result = await action("updatePassword", "/auth/update-password", { password: "a-long-new-password", confirm: "a-long-new-password" });
  assert.match(await result.text(), /expired/);
  result = await request("/auth/confirm?token_hash=invalid&type=recovery");
  assert.equal(new URL(result.headers.get("location"), origin).pathname, "/auth/link-error");
  users.get("parent@example.test").app_metadata = {};
  result = await request("/parents/dashboard", parent); assert.ok(!(await result.text()).includes("Signed in as"), "revoked role loses access immediately");
  result = await request("/student/dashboard", student, { method: "POST", headers: { "Next-Action": actionId("logout"), Origin: origin, "Content-Type": "text/plain;charset=UTF-8" }, body: "[]" });
  assert.match(result.headers.get("x-action-redirect") ?? "", /^\//);
  assert.ok(result.headers.getSetCookie().some(c => c.includes("Max-Age=0")), "logout clears session cookie");
  const booking = await (await request("/book")).text(); assert.ok(booking.includes('value="15"') || booking.includes('<option>15</option>'));
  console.log("PASS: expired sessions, anonymous redirects, both role dashboards, role isolation, untrusted metadata, invalid/valid login, reset, invalid link, revoked role, sign-out, and booking age 15.");
} catch (error) { console.error(logs.slice(-3000)); throw error; }
finally { app.kill(); provider.closeAllConnections(); await new Promise(resolve => provider.close(resolve)); }
