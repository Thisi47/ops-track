import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// On définit quelles routes sont protégées (ici, tout ce qui est à la racine et au-delà)
const isProtectedRoute = createRouteMatcher(["(.)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  matcher: [
    // Ignore les fichiers statiques et les internes de Next.js
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Toujours appliquer aux routes API
    "/(api|trpc)(.*)",
  ],
};
