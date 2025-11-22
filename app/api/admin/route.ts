import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { Role } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== Role.ADMIN) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const kycStatus = searchParams.get('kycStatus')

    if (type === 'products') {
      const products = await prisma.product.findMany({
        include: {
          vendor: true,
          images: true,
          _count: {
            select: { reviews: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      })

      return NextResponse.json(products)
    }

    if (type === 'vendors') {
      const vendors = await prisma.vendor.findMany({
        where: kycStatus ? { kycStatus } : undefined,
        include: {
          user: {
            include: {
              profile: true
            }
          },
          _count: {
            select: { products: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      })

      return NextResponse.json(vendors)
    }

    return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 })

  } catch (error) {
    console.error('Admin GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== Role.ADMIN) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { type, productId, vendorId, action, kycStatus, reason } = body

    if (type === 'product' && productId && action) {
      const product = await prisma.product.update({
        where: { id: productId },
        data: {
          isActive: action === 'approve' ? true : action === 'reject' ? false : undefined
        },
        include: {
          vendor: true,
          images: true
        }
      })

      return NextResponse.json({
        success: true,
        message: `Product ${action}d successfully`,
        product
      })
    }

    if (type === 'vendor' && vendorId && kycStatus) {
      const vendor = await prisma.vendor.update({
        where: { id: vendorId },
        data: { kycStatus },
        include: {
          user: {
            include: {
              profile: true
            }
          }
        }
      })

      return NextResponse.json({
        success: true,
        message: `Vendor KYC ${kycStatus.toLowerCase()}`,
        vendor
      })
    }

    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })

  } catch (error) {
    console.error('Admin PATCH error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
