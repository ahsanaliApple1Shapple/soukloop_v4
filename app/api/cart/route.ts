import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    // TODO: Get user ID from session
    const userId = 'temp-user-id' // Replace with actual user ID

    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: true,
                vendor: true
              }
            }
          },
          orderBy: { createdAt: 'asc' }
        }
      }
    })

    if (!cart) {
      // Create empty cart if none exists
      const newCart = await prisma.cart.create({
        data: { userId },
        include: {
          items: {
            include: {
              product: {
                include: {
                  images: true,
                  vendor: true
                }
              }
            }
          }
        }
      })
      return NextResponse.json(newCart)
    }

    return NextResponse.json(cart)

  } catch (error) {
    console.error('Cart GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
