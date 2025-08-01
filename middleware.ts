export { default } from "next-auth/middleware";

export const config = {
  // Lindungi semua path yang dimulai dengan /dashboard
  matcher: ["/dashboard/:path*"],
};
