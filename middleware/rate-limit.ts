import { NextRequest, NextResponse } from 'next/server'
import { loginRateLimiter, checkoutRateLimiter, apiRateLimiter } from '@/lib/rate-limiter'

// Rate limit middleware for Next.js API routes
export async function withRateLimit(
  request: NextRequest,
  limiter: any,
  keyGenerator: (request: NextRequest) => string
) {
  try {
    const key = keyGenerator(request)
    await limiter.consume(key)
    return null // No rate limit exceeded
  } catch (rejRes: any) {
    const secs = Math.round(rejRes.msBeforeNext / 1000) || 1
    
    return NextResponse.json(
      {
        error: 'Too Many Requests',
        message: 'Rate limit exceeded. Please try again later.',
        retryAfter: secs
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(secs),
          'X-RateLimit-Limit': String(limiter.points),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(Date.now() + rejRes.msBeforeNext)
        }
      }
    )
  }
}

// Login rate limit (5 attempts per 15 minutes per IP)
export async function checkLoginRateLimit(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : 
    request.headers.get('x-real-ip') || 'unknown'
  
  return withRateLimit(request, loginRateLimiter, () => ip)
}

// Checkout rate limit (10 attempts per hour per user)
export async function checkCheckoutRateLimit(request: NextRequest, userId: string) {
  return withRateLimit(request, checkoutRateLimiter, () => userId)
}

// API rate limit (100 requests per 15 minutes per IP)
export async function checkApiRateLimit(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : 
    request.headers.get('x-real-ip') || 'unknown'
  
  return withRateLimit(request, apiRateLimiter, () => ip)
}

// Get client IP from request
export function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : 
    request.headers.get('x-real-ip') || 'unknown'
  
  return ip
}

// Rate limit response helper
export function createRateLimitResponse(msBeforeNext: number) {
  const secs = Math.round(msBeforeNext / 1000) || 1
  
  return NextResponse.json(
    {
      error: 'Too Many Requests',
      message: 'Rate limit exceeded. Please try again later.',
      retryAfter: secs
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(secs),
        'X-RateLimit-Limit': '5',
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': String(Date.now() + msBeforeNext)
      }
    }
  )
}
