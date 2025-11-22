import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const q = searchParams.get('q') || ''
    const category = searchParams.get('category') || ''

    const where = {
      isActive: true,
      ...(q && {
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } }
        ]
      }),
      ...(category && { category })
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          vendor: true,
          images: true,
          _count: {
            select: { reviews: true }
          }
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ])

    return NextResponse.json({
      items: products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    })

  } catch (error) {
    console.error('Products GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, price, category, quantity, images } = body

    // TODO: Add authentication check for SELLER role
    // TODO: Get vendor ID from authenticated user

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        quantity: parseInt(quantity),
        vendorId: 'temp-vendor-id', // Replace with actual vendor ID
        slug: name.toLowerCase().replace(/\s+/g, '-'),
        images: {
          create: images?.map((img: any, index: number) => ({
            url: img.url,
            alt: img.alt || name,
            order: index,
            isPrimary: index === 0
          })) || []
        }
      },
      include: {
        images: true,
        vendor: true
      }
    })

    return NextResponse.json(product, { status: 201 })

  } catch (error) {
    console.error('Products POST error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
