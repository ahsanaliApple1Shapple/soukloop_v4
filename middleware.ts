import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { Role } from '@prisma/client'

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl
    const token = req.nextauth.token

    // Allow public GET requests to /api/products/*
    if (pathname.startsWith('/api/products/') && req.method === 'GET') {
      return NextResponse.next()
    }

    // Require session for /api/vendor/* and /api/admin/*
    if (pathname.startsWith('/api/vendor/') || pathname.startsWith('/api/admin/')) {
      // Check if user is authenticated
      if (!token) {
        return NextResponse.json(
          { error: 'Authentication required' },
          { status: 401 }
        )
      }

      // Check role-based access
      if (pathname.startsWith('/api/vendor/')) {
        if (token.role !== Role.SELLER && token.role !== Role.ADMIN) {
          return NextResponse.json(
            { error: 'Seller role required' },
            { status: 403 }
          )
        }
      }

      if (pathname.startsWith('/api/admin/')) {
        if (token.role !== Role.ADMIN) {
          return NextResponse.json(
            { error: 'Admin role required' },
            { status: 403 }
          )
        }
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl

        // Allow public GET requests to /api/products/*
        if (pathname.startsWith('/api/products/') && req.method === 'GET') {
          return true
        }

        // For all other API routes, require authentication
        if (pathname.startsWith('/api/')) {
          return !!token
        }

        // Allow all non-API routes
        return true
      },
    },
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
}
