import {
  landingPageSeenCookieMaxAgeSeconds,
  landingPageSeenCookieName,
  landingRedirectPageCookieMaxAgeSeconds,
  landingRedirectPageCookieName,
} from '@/lib/landing-page'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith('/landing')) {
    if (!request.cookies.has(landingPageSeenCookieName)) {
      // Hasn't visited this site, save destination and send to /landing
      const redirectResponse = NextResponse.redirect(
        new URL('/landing', request.url),
      )

      // Set temporary cookie with original intended route
      redirectResponse.cookies.set({
        name: landingRedirectPageCookieName,
        value: request.nextUrl.pathname,
        maxAge: landingRedirectPageCookieMaxAgeSeconds,
        sameSite: 'strict',
        secure: true,
        httpOnly: true,
      })

      return redirectResponse
    } else {
      // Has visited, refresh cookie and move on through
      const passOnResponse = NextResponse.next()
      passOnResponse.cookies.set({
        name: landingPageSeenCookieName,
        value: 'true',
        path: '/',
        maxAge: landingPageSeenCookieMaxAgeSeconds,
        sameSite: 'strict',
        secure: true,
        httpOnly: true,
      })

      return passOnResponse
    }
  }

  const initialResponse = NextResponse.next()
  return initialResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - /landing/enter
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - opengraph-image and twitter-image dynamic generators
     */
    '/((?!/landing/enter|api|_next/static|_next/image|.well-known|images|favicon.ico|sitemap.xml|robots.txt|.*opengraph-image|.*twitter-image).*)',
  ],
}
