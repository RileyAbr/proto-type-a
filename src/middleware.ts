import { seenLandingPageMaxAgeSeconds } from '@/lib/time'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // If the user has never visited the landing page, we send them to the landing page
  if (!request.cookies.has('seenLandingPage')) {
    return NextResponse.redirect(new URL('/landing', request.url))
  }

  // If the user has already visited before, just refresh the cookies so they can skip the loading screen
  const response = NextResponse.next()
  response.cookies.set({
    name: 'seenLandingPage',
    value: 'true',
    domain: 'rileyabrahamson.com',
    path: '/',
    maxAge: seenLandingPageMaxAgeSeconds,
    sameSite: 'strict',
    secure: true,
    httpOnly: true,
  })

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - /landing page
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!landing|api|_next/static|_next/image|images|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}
