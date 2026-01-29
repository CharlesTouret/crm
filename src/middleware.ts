import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Pages publiques (pas besoin d'auth)
const publicPages = ['/login', '/']

// Routes API publiques
const publicApiRoutes = ['/api/auth/login']

// Pages protégées (nécessitent auth)
const protectedPages = [
  '/dashboard',
  '/peoples',
  '/companies',
  '/deals',
  '/follow-ups',
  '/prospects-2',
]

// Routes API protégées
const protectedApiRoutes = [
  '/api/auth/me',
  '/api/auth/logout',
  '/api/peoples',
  '/api/companies',
  '/api/deals',
  '/api/follow-ups',
  '/api/prospects-2',
]

function isPublicPage(pathname: string): boolean {
  return publicPages.some((route) => pathname === route || pathname.startsWith(route + '/'))
}

function isPublicApiRoute(pathname: string): boolean {
  return publicApiRoutes.some((route) => pathname.startsWith(route))
}

function isProtectedPage(pathname: string): boolean {
  return protectedPages.some((route) => pathname === route || pathname.startsWith(route + '/'))
}

function isProtectedApiRoute(pathname: string): boolean {
  return protectedApiRoutes.some((route) => pathname.startsWith(route))
}

async function verifyToken(accessToken: string): Promise<boolean> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const { data, error } = await supabase.auth.getUser(accessToken)

  return !error && !!data.user
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const accessToken = request.cookies.get('access_token')?.value

  // Routes API publiques → laisser passer
  if (isPublicApiRoute(pathname)) {
    return NextResponse.next()
  }

  // Routes API protégées → vérifier token
  if (isProtectedApiRoute(pathname)) {
    if (!accessToken) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    const isValid = await verifyToken(accessToken)
    if (!isValid) {
      // Supprimer le cookie invalide
      const response = NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 })
      response.cookies.delete('access_token')
      response.cookies.delete('refresh_token')
      return response
    }

    return NextResponse.next()
  }

  // Pages publiques
  if (isPublicPage(pathname)) {
    // Si déjà connecté et sur /login → vérifier token puis rediriger
    if (pathname === '/login' && accessToken) {
      const isValid = await verifyToken(accessToken)
      if (isValid) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }
      // Token invalide → supprimer cookies et rester sur login
      const response = NextResponse.next()
      response.cookies.delete('access_token')
      response.cookies.delete('refresh_token')
      return response
    }
    return NextResponse.next()
  }

  // Pages protégées → vérifier token
  if (isProtectedPage(pathname)) {
    if (!accessToken) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }

    const isValid = await verifyToken(accessToken)
    if (!isValid) {
      // Supprimer cookies invalides et rediriger vers login
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      const response = NextResponse.redirect(loginUrl)
      response.cookies.delete('access_token')
      response.cookies.delete('refresh_token')
      return response
    }

    return NextResponse.next()
  }

  // Toute autre route → laisser passer
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.svg$).*)'],
}
