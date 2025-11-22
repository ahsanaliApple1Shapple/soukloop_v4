import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Role } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { storeName } = body

    if (!storeName) {
      return NextResponse.json(
        { error: 'Store name is required' },
        { status: 400 }
      )
    }

    // TODO: Get user ID from session
    const userId = 'temp-user-id' // Replace with actual user ID

    // Check if vendor already exists
    const existingVendor = await prisma.vendor.findUnique({
      where: { userId }
    })

    if (existingVendor) {
      return NextResponse.json(
        { error: 'Vendor account already exists' },
        { status: 409 }
      )
    }

    // Update user role to SELLER
    await prisma.user.update({
      where: { id: userId },
      data: { role: Role.SELLER }
    })

    // Create vendor profile
    const vendor = await prisma.vendor.create({
      data: {
        userId,
        storeName,
        slug: storeName.toLowerCase().replace(/\s+/g, '-'),
        description: '',
        kycStatus: 'PENDING',
        commissionBps: 500, // 5% default commission
        isActive: true
      },
      include: {
        user: {
          include: {
            profile: true
          }
        }
      }
    })

    return NextResponse.json(vendor, { status: 201 })

  } catch (error) {
    console.error('Vendor enable POST error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
