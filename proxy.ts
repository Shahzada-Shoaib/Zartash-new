import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const cookieName = "zartash_admin_session";
const sessionAge = 8 * 60 * 60;

function sign(expires: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET!)
    .update(JSON.stringify([expires, process.env.ADMIN_USERNAME, process.env.ADMIN_PASSWORD])).digest("hex");
}

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const configured = Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET);
  const loginUrl = new URL("/admin/login", request.url);

  if (path === "/admin/logout" && request.method === "POST") {
    if (request.headers.get("origin") !== request.nextUrl.origin) return new NextResponse(null, { status: 403 });
    const response = NextResponse.redirect(loginUrl, 303);
    response.cookies.delete(cookieName);
    return response;
  }

  if (path === "/admin/login") {
    if (request.method !== "POST") return NextResponse.next();
    if (request.headers.get("origin") !== request.nextUrl.origin) return new NextResponse(null, { status: 403 });
    const form = await request.formData();
    if (!configured || form.get("username") !== process.env.ADMIN_USERNAME || form.get("password") !== process.env.ADMIN_PASSWORD) {
      loginUrl.searchParams.set("error", configured ? "invalid" : "setup");
      return NextResponse.redirect(loginUrl, 303);
    }
    const expires = String(Math.floor(Date.now() / 1000) + sessionAge);
    const response = NextResponse.redirect(new URL("/admin", request.url), 303);
    response.cookies.set(cookieName, `${expires}.${sign(expires)}`, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: sessionAge,
    });
    return response;
  }

  const protectedRoute = path === "/admin" || path.startsWith("/admin/") || path.startsWith("/api/admin/") || path === "/api/cloudinary/upload";
  // Server actions must also require login when submitted through another page.
  if (!protectedRoute && !request.headers.has("next-action")) return NextResponse.next();
  const [expires, signature] = (request.cookies.get(cookieName)?.value ?? "").split(".");
  const authenticated = configured && /^\d+$/.test(expires) && Number(expires) > Date.now() / 1000
    && /^[a-f0-9]{64}$/.test(signature ?? "")
    && timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(sign(expires), "hex"));
  if (!authenticated) {
    return path.startsWith("/api/")
      ? NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Please log in as admin." } }, { status: 401 })
      : NextResponse.redirect(loginUrl, 303);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
