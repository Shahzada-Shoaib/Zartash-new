/** Routes that use the marketing header and route transition wrapper. */
export function shouldUseMarketingSiteChrome(pathname: string | null): boolean {
  if (pathname == null || pathname === "") return true;
  if (pathname.startsWith("/admin")) return false;
  if (pathname === "/cloudinary-test" || pathname === "/supabase-test") return false;
  return true;
}
