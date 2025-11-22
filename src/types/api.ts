// Ecommerce API TypeScript interfaces and types

// ===== ENUMS =====
export type Role = 'USER' | 'SELLER' | 'ADMIN'
export type KycStatus = 'PENDING' | 'APPROVED' | 'REJECTED'
export type OrderStatus = 'PENDING' | 'PAID' | 'FULFILLED' | 'CANCELED' | 'REFUNDED'
export type PaymentProvider = 'STRIPE' | 'PAYPAL' | 'COINBASE'
export type PaymentStatus = 'PENDING' | 'SUCCEEDED' | 'FAILED' | 'REFUNDED'
export type NotificationType = 'ORDER_UPDATE' | 'MESSAGE' | 'FOLLOW' | 'SYSTEM'

// ===== UTILITY TYPES =====
export type ApiResponse<T> = {
  data: T | null
  error: { code: string; message: string } | null
}

// ===== DTOs =====
export interface CreateMessageDto {
  conversationId: string
  body: string
  mediaUrl?: string
}

export interface CreateReviewDto {
  productId: string
  rating: number
  comment?: string
}

// ===== USER & AUTHENTICATION =====
export interface User {
  id: string
  email: string
  username: string
  roles: Role[]
  createdAt: string
  updatedAt: string
}

export interface UserProfile {
  userId: string
  fullName?: string
  avatarUrl?: string
  bio?: string
}

// ===== ADDRESSES =====
export interface Address {
  id: string
  userId: string
  line1: string
  city: string
  state?: string
  postalCode: string
  country: string
  phone?: string
  isDefault: boolean
}

// ===== VENDORS =====
export interface Vendor {
  id: string
  userId: string
  storeName: string
  slug: string
  kycStatus: KycStatus
  commissionBps: number // Commission in basis points (e.g., 250 = 2.5%)
  createdAt: string
}

// ===== PRODUCTS =====
export interface Product {
  id: string
  vendorId: string
  title: string
  description?: string
  priceCents: number
  stock: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductImage {
  id: string
  productId: string
  url: string
  alt?: string
}

export interface ProductsListResponse {
  items: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// ===== CART =====
export interface Cart {
  id: string
  userId: string
  items: CartItem[]
}

export interface CartItem {
  id: string
  cartId: string
  productId: string
  quantity: number
  priceCents: number
  vendorId: string
}

// ===== ORDERS =====
export interface Order {
  id: string
  userId: string
  status: OrderStatus
  totalCents: number
  currency: string
  createdAt: string
  items: OrderItem[]
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  title: string
  quantity: number
  priceCents: number
  vendorId: string
}

export interface AddressDto {
  firstName: string
  lastName: string
  company?: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  phone?: string
}

// ===== PAYMENTS =====
export interface Payment {
  id: string
  orderId: string
  provider: PaymentProvider
  providerRef: string
  status: PaymentStatus
  amountCents: number
  currency: string
  createdAt: string
}

// ===== REFUNDS =====
export interface Refund {
  id: string
  orderId: string
  amountCents: number
  provider: PaymentProvider
  providerRef?: string
  status: 'pending' | 'approved' | 'rejected' | 'processed'
  createdAt: string
}

// ===== REVIEWS =====
export interface Review {
  id: string
  productId: string
  userId: string
  rating: number
  comment?: string
  isVerified: boolean
  createdAt: string
}

// ===== NOTIFICATIONS =====
export interface Notification {
  id: string
  userId: string
  type: NotificationType
  data: any
  isRead: boolean
  createdAt: string
}

// ===== MESSAGING =====
export interface ConversationParticipant {
  id: string
  conversationId: string
  userId: string
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  body: string
  mediaUrl?: string
  createdAt: string
}

export interface Conversation {
  id: string
  participants: ConversationParticipant[]
  lastMessage?: Message
  unreadCount: number
  updatedAt: string
}

// ===== API RESPONSE TYPES =====
// ApiResponse is now defined in UTILITY TYPES section above

// ===== PAGINATION =====
export interface PaginationParams {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// ===== SEARCH & FILTERS =====
export interface ProductFilters {
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  rating?: number
  tags?: string[]
}

export interface SearchParams extends PaginationParams {
  q?: string
  filters?: ProductFilters
}

// ===== FORM TYPES =====
export interface CreateProductDto {
  name: string
  description?: string
  price: number
  category: string
  brand?: string
  sku?: string
  stock: number
  images?: Omit<ProductImage, 'id'>[]
  tags?: string[]
}

export type UpdateProductDto = Partial<CreateProductDto>

export interface CreateUserDto {
  email: string
  username: string
  password: string
  fullName?: string
}

export interface LoginDto {
  email: string
  password: string
}

export interface UpdateUserProfileDto {
  fullName?: string
  bio?: string
  avatarUrl?: string
}

// ===== VENDOR TYPES =====
export interface VendorProfile {
  id: string
  storeName: string
  slug: string
  description?: string
  logo?: string
  banner?: string
  isActive: boolean
  isVerified: boolean
  rating: number
  totalSales: number
  totalProducts: number
  categories: string[]
  contactInfo: {
    email: string
    phone?: string
    website?: string
    address?: AddressDto
  }
  bankInfo?: {
    accountNumber: string
    routingNumber: string
    accountHolderName: string
  }
  taxInfo?: {
    taxId: string
    businessType: string
  }
  createdAt: string
  updatedAt: string
}

// ===== ANALYTICS TYPES =====
export interface SalesAnalytics {
  totalSales: number
  totalOrders: number
  averageOrderValue: number
  salesByMonth: Record<string, number>
  topProducts: Array<{
    productId: string
    productName: string
    sales: number
    revenue: number
  }>
}

export interface VendorAnalytics {
  totalProducts: number
  activeProducts: number
  totalOrders: number
  pendingOrders: number
  totalRevenue: number
  recentOrders: Order[]
  lowStockProducts: Product[]
}

// ===== ERROR TYPES =====
export interface ApiError {
  code: string
  message: string
  details?: Record<string, unknown>
  timestamp: string
}

// ===== WEBHOOK TYPES =====
export interface WebhookEvent {
  id: string
  type: string
  data: Record<string, unknown>
  createdAt: string
}

// All types are already exported above as interfaces