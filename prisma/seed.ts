import { PrismaClient, Role, KycStatus } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create admin user
  console.log('👑 Creating admin user...')
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: await hash('admin123', 12),
      role: Role.ADMIN,
      emailVerified: new Date(),
      profile: {
        create: {
          firstName: 'Admin',
          lastName: 'User',
          phone: '+1234567890',
          bio: 'System Administrator',
        },
      },
    },
  })
  console.log(`✅ Admin user created: ${adminUser.email}`)

  // Create vendor user
  console.log('🏪 Creating vendor user...')
  const vendorUser = await prisma.user.upsert({
    where: { email: 'vendor@example.com' },
    update: {},
    create: {
      email: 'vendor@example.com',
      name: 'Vendor User',
      password: await hash('vendor123', 12),
      role: Role.SELLER,
      emailVerified: new Date(),
      profile: {
        create: {
          firstName: 'John',
          lastName: 'Vendor',
          phone: '+1234567891',
          bio: 'Electronics Store Owner',
        },
      },
      vendor: {
        create: {
          storeName: 'TechGear Pro',
          slug: 'techgear-pro',
          description: 'Premium electronics and gadgets for tech enthusiasts',
          kycStatus: KycStatus.APPROVED,
          commissionBps: 500, // 5% commission
          isActive: true,
        },
      },
    },
  })
  console.log(`✅ Vendor user created: ${vendorUser.email}`)

  // Get the vendor to create products
  const vendor = await prisma.vendor.findUnique({
    where: { userId: vendorUser.id },
  })

  if (!vendor) {
    throw new Error('Vendor not found')
  }

  // Create products for the vendor
  console.log('📦 Creating products...')
  
  const products = [
    {
      name: 'Wireless Bluetooth Headphones',
      slug: 'wireless-bluetooth-headphones',
      description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
      price: 199.99,
      comparePrice: 249.99,
      sku: 'WBH-001',
      category: 'Audio',
      tags: JSON.stringify(['wireless', 'bluetooth', 'headphones', 'noise-cancellation']),
      quantity: 50,
      weight: 0.3,
      dimensions: '{"length": 20, "width": 18, "height": 8}',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
          alt: 'Wireless Bluetooth Headphones',
          order: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
          alt: 'Wireless Bluetooth Headphones - Side View',
          order: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'Smart Fitness Watch',
      slug: 'smart-fitness-watch',
      description: 'Advanced fitness tracking watch with heart rate monitor, GPS, and water resistance.',
      price: 299.99,
      comparePrice: 349.99,
      sku: 'SFW-002',
      category: 'Wearables',
      tags: JSON.stringify(['fitness', 'watch', 'smart', 'gps', 'heart-rate']),
      quantity: 30,
      weight: 0.05,
      dimensions: '{"length": 4, "width": 4, "height": 1}',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
          alt: 'Smart Fitness Watch',
          order: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=800',
          alt: 'Smart Fitness Watch - On Wrist',
          order: 1,
          isPrimary: false,
        },
      ],
    },
    {
      name: 'Portable Power Bank',
      slug: 'portable-power-bank',
      description: 'High-capacity 20000mAh power bank with fast charging and multiple ports.',
      price: 49.99,
      comparePrice: 69.99,
      sku: 'PPB-003',
      category: 'Accessories',
      tags: JSON.stringify(['power-bank', 'charging', 'portable', 'fast-charge']),
      quantity: 100,
      weight: 0.4,
      dimensions: '{"length": 15, "width": 7, "height": 2}',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1609592809222-0b9a0b7b0b0b?w=800',
          alt: 'Portable Power Bank',
          order: 0,
          isPrimary: true,
        },
        {
          url: 'https://images.unsplash.com/photo-1609592809222-0b9a0b7b0b0c?w=800',
          alt: 'Portable Power Bank - Charging',
          order: 1,
          isPrimary: false,
        },
      ],
    },
  ]

  for (const productData of products) {
    const { images, ...productInfo } = productData
    
    const product = await prisma.product.upsert({
      where: {
        vendorId_slug: {
          vendorId: vendor.id,
          slug: productInfo.slug,
        },
      },
      update: {},
      create: {
        ...productInfo,
        vendorId: vendor.id,
        images: {
          create: images,
        },
      },
    })
    console.log(`✅ Product created: ${product.name}`)
  }

  // Create buyer user with empty cart
  console.log('🛒 Creating buyer user...')
  const buyerUser = await prisma.user.upsert({
    where: { email: 'buyer@example.com' },
    update: {},
    create: {
      email: 'buyer@example.com',
      name: 'Buyer User',
      password: await hash('buyer123', 12),
      role: Role.USER,
      emailVerified: new Date(),
      profile: {
        create: {
          firstName: 'Jane',
          lastName: 'Buyer',
          phone: '+1234567892',
          bio: 'Tech enthusiast and online shopper',
        },
      },
      addresses: {
        create: [
          {
            type: 'shipping',
            firstName: 'Jane',
            lastName: 'Buyer',
            address1: '123 Main Street',
            city: 'New York',
            state: 'NY',
            postalCode: '10001',
            country: 'US',
            phone: '+1234567892',
            isDefault: true,
          },
          {
            type: 'billing',
            firstName: 'Jane',
            lastName: 'Buyer',
            address1: '123 Main Street',
            city: 'New York',
            state: 'NY',
            postalCode: '10001',
            country: 'US',
            phone: '+1234567892',
            isDefault: true,
          },
        ],
      },
      cart: {
        create: {
          // Empty cart - no items
        },
      },
    },
  })
  console.log(`✅ Buyer user created: ${buyerUser.email}`)

  console.log('🎉 Seed completed successfully!')
  console.log('\n📊 Summary:')
  console.log(`- Admin user: ${adminUser.email}`)
  console.log(`- Vendor user: ${vendorUser.email} (${vendor.storeName})`)
  console.log(`- Buyer user: ${buyerUser.email}`)
  console.log(`- Products created: ${products.length}`)
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
