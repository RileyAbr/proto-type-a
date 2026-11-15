import {
  landingPageSeenCookieMaxAgeSeconds,
  landingPageSeenCookieName,
  landingRedirectPageCookieName,
} from '@/lib/landing-page'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const cookieStore = await cookies()

  // Set cookie after having visited /landing
  cookieStore.set({
    name: landingPageSeenCookieName,
    value: 'true',
    maxAge: landingPageSeenCookieMaxAgeSeconds,
    sameSite: 'strict',
    secure: true,
    httpOnly: true,
  })

  if (cookieStore.has(landingRedirectPageCookieName)) {
    const redirectPathCookie = cookieStore.get(landingRedirectPageCookieName)

    if (redirectPathCookie) {
      try {
        const redirectPath = new URL(redirectPathCookie.value, request.url)

        cookieStore.delete(landingRedirectPageCookieName)

        return NextResponse.redirect(redirectPath)
      } catch (err) {
        const redirectPath = new URL('/')
        return NextResponse.redirect(redirectPath)
      }
    }
  }

  const redirectPath = new URL('/', request.url)
  return NextResponse.redirect(redirectPath)
}
