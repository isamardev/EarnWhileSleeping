/**
 * Use with `signOut({ callbackUrl })` from the **browser** only.
 *
 * Builds an absolute URL from the current page so logout lands on the same host the user
 * actually used (avoids resolving against `NEXTAUTH_URL` alone, which may be wrong in prod).
 *
 * `npm run dev` binds `-H 0.0.0.0` so the LAN can connect; if someone opens
 * `http://0.0.0.0:3000`, `window.location.origin` would be that — we normalize to
 * `http://localhost:3000` (same port/protocol) so the address bar shows a real host.
 */
export function getAuthRedirectUrl(path: string = "/"): string {
  if (typeof window === "undefined") return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  const { protocol, hostname, port } = window.location;

  if (hostname === "0.0.0.0") {
    const portPart = port ? `:${port}` : "";
    return `${protocol}//localhost${portPart}${p}`;
  }

  return `${window.location.origin}${p}`;
}
