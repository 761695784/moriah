import { NextResponse, type NextRequest } from "next/server";

/**
 * Protection d'une démonstration (Basic Auth) — active seulement si DEMO_USER et DEMO_PASSWORD sont définis.
 * Ajoute X-Robots-Tag: noindex tant que DEMO_MODE n'est pas "false".
 * En local sans variables : site accessible, toujours en noindex.
 */
export function proxy(request: NextRequest) {
  const user = process.env.DEMO_USER;
  const password = process.env.DEMO_PASSWORD;

  if (user && password) {
    const [scheme, encoded] = (request.headers.get("authorization") ?? "").split(" ");
    const [u, p] = scheme === "Basic" && encoded ? atob(encoded).split(":") : [];
    if (u !== user || p !== password) {
      return new NextResponse("Accès réservé.", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Demo", charset="UTF-8"' },
      });
    }
  }

  const response = NextResponse.next();
  if (process.env.DEMO_MODE !== "false") response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
