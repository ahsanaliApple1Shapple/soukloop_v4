import { apiGet, apiPost, type ApiResponse } from '../lib/api'
import type { Order, Refund, AddressDto } from '../types/api'

// Orders service functions
export async function checkout(data: { 
  shippingAddr: AddressDto 
}): Promise<ApiResponse<Order>> {
  return apiPost<Order>('/api/orders/checkout', data)
}

export async function listOrders(): Promise<ApiResponse<Order[]>> {
  return apiGet<Order[]>('/api/orders')
}

export async function listVendorOrders(): Promise<ApiResponse<Order[]>> {
  return apiGet<Order[]>('/api/vendor/orders')
}

export async function refund(orderId: string): Promise<ApiResponse<Refund>> {
  return apiPost<Refund>(`/api/orders/${orderId}/refund`, {})
}

// Example usage:
/*
// Checkout with shipping address
const { data: order, error: checkoutError } = await checkout({
  shippingAddr: {
    firstName: 'John',
    lastName: 'Doe',
    company: 'Acme Corp',
    street: '123 Main St',
    city: 'Anytown',
    state: 'CA',
    zipCode: '12345',
    country: 'USA',
    phone: '+1-555-0123'
  }
})

if (checkoutError) {
  console.error('Checkout failed:', checkoutError.message)
} else {
  console.log('Order created:', order?.id, 'Total:', order?.total)
}

// List customer orders
const { data: orders, error: ordersError } = await listOrders()

if (ordersError) {
  console.error('Failed to fetch orders:', ordersError.message)
} else {
  console.log(`Found ${orders?.length} orders`)
  orders?.forEach(order => {
    console.log(`- Order ${order.id}: ${order.status} - $${order.total}`)
  })
}

// List vendor orders
const { data: vendorOrders, error: vendorError } = await listVendorOrders()

if (vendorError) {
  console.error('Failed to fetch vendor orders:', vendorError.message)
} else {
  console.log(`Found ${vendorOrders?.length} vendor orders`)
  vendorOrders?.forEach(order => {
    console.log(`- Order ${order.id}: ${order.status} - $${order.total}`)
  })
}

// Request refund
const { data: refund, error: refundError } = await refund('order123')

if (refundError) {
  console.error('Refund request failed:', refundError.message)
} else {
  console.log('Refund requested:', refund?.id, 'Amount:', refund?.amount)
}

// Complete checkout workflow example
export async function completeCheckoutWorkflow(shippingAddress: AddressDto) {
  try {
    // Step 1: Checkout
    const { data: order, error: checkoutError } = await checkout({ shippingAddr: shippingAddress })
    
    if (checkoutError) {
      throw new Error(`Checkout failed: ${checkoutError.message}`)
    }
    
    console.log('Order created successfully:', order?.id)
    
    // Step 2: Process payment (this would typically be handled by a payment service)
    // For now, we'll just log the order details
    console.log('Order details:', {
      id: order?.id,
      total: order?.total,
      status: order?.status,
      items: order?.items.length
    })
    
    return order
  } catch (error) {
    console.error('Checkout workflow failed:', error)
    throw error
  }
}

// Order status tracking example
export async function trackOrderStatus(orderId: string) {
  const { data: orders, error } = await listOrders()
  
  if (error) {
    console.error('Failed to fetch orders:', error.message)
    return null
  }
  
  const order = orders?.find(o => o.id === orderId)
  
  if (!order) {
    console.log('Order not found')
    return null
  }
  
  console.log(`Order ${orderId} status: ${order.status}`)
  
  if (order.trackingNumber) {
    console.log(`Tracking number: ${order.trackingNumber}`)
  }
  
  return order
}
*/
