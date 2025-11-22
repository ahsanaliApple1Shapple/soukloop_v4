import useSWR from 'swr'
import { listOrders, listVendorOrders, checkout, refund } from '../services/orders.service'
import type { Order, AddressDto } from '../types/api'

// ===== USER ORDERS HOOK =====
export function useOrders() {
  const { data, error, isLoading, mutate } = useSWR('/api/orders', async () => {
    const { data, error } = await listOrders()
    if (error) {
      throw new Error(error.message)
    }
    return data
  })

  return {
    data,
    error,
    isLoading,
    mutate
  }
}

// ===== VENDOR ORDERS HOOK =====
export function useVendorOrders() {
  const { data, error, isLoading, mutate } = useSWR('/api/vendor/orders', async () => {
    const { data, error } = await listVendorOrders()
    if (error) {
      throw new Error(error.message)
    }
    return data
  })

  return {
    data,
    error,
    isLoading,
    mutate
  }
}

// ===== CHECKOUT HOOK =====
export function useCheckout() {
  const { mutate: refreshOrders } = useSWR('/api/orders')
  const { mutate: refreshVendorOrders } = useSWR('/api/vendor/orders')
  const { mutate: refreshCart } = useSWR('/api/cart')

  const checkoutAction = async (dto: { shippingAddr: AddressDto }) => {
    const { data, error } = await checkout(dto)
    if (error) {
      throw new Error(error.message)
    }
    // Refresh orders and cart
    await Promise.all([
      refreshOrders(),
      refreshVendorOrders(),
      refreshCart()
    ])
    return data
  }

  return {
    checkout: checkoutAction
  }
}

// ===== REFUND HOOK =====
export function useRefund() {
  const { mutate: refreshOrders } = useSWR('/api/orders')
  const { mutate: refreshVendorOrders } = useSWR('/api/vendor/orders')

  const refundAction = async (orderId: string) => {
    const { data, error } = await refund(orderId)
    if (error) {
      throw new Error(error.message)
    }
    // Refresh orders
    await Promise.all([
      refreshOrders(),
      refreshVendorOrders()
    ])
    return data
  }

  return {
    refund: refundAction
  }
}

// ===== COMBINED ORDERS MANAGEMENT HOOK =====
export function useOrdersManagement() {
  const { data: orders, error: ordersError, isLoading: isLoadingOrders } = useOrders()
  const { data: vendorOrders, error: vendorOrdersError, isLoading: isLoadingVendorOrders } = useVendorOrders()
  const { checkout } = useCheckout()
  const { refund } = useRefund()

  return {
    // User orders
    orders,
    isLoadingOrders,
    isErrorOrders: !!ordersError,
    ordersError,

    // Vendor orders
    vendorOrders,
    isLoadingVendorOrders,
    isErrorVendorOrders: !!vendorOrdersError,
    vendorOrdersError,

    // Actions
    checkout,
    refund
  }
}

// ===== ORDER STATUS HELPERS =====
export function useOrderStatusHelpers() {
  const { data: orders } = useOrders()

  const getOrdersByStatus = (status: Order['status']) => {
    if (!orders) return []
    return orders.filter(order => order.status === status)
  }

  const getPendingOrders = () => getOrdersByStatus('PENDING')
  const getPaidOrders = () => getOrdersByStatus('PAID')
  const getFulfilledOrders = () => getOrdersByStatus('FULFILLED')
  const getCanceledOrders = () => getOrdersByStatus('CANCELED')
  const getRefundedOrders = () => getOrdersByStatus('REFUNDED')

  const getTotalOrders = () => orders?.length || 0
  const getTotalSpent = () => {
    if (!orders) return 0
    return orders
      .filter(order => order.status === 'FULFILLED')
      .reduce((total, order) => total + order.totalCents, 0)
  }

  const getRecentOrders = (limit: number = 5) => {
    if (!orders) return []
    return orders
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  }

  return {
    getOrdersByStatus,
    getPendingOrders,
    getPaidOrders,
    getFulfilledOrders,
    getCanceledOrders,
    getRefundedOrders,
    getTotalOrders,
    getTotalSpent,
    getRecentOrders
  }
}

// Example usage:
/*
import { useOrders, useVendorOrders, useCheckout, useRefund, useOrdersManagement } from 'src/hooks/useOrders'

// User orders
function OrdersPage() {
  const { data: orders, isLoading, isError, error } = useOrders()

  if (isLoading) return <div>Loading orders...</div>
  if (isError) return <div>Error: {error?.message}</div>

  return (
    <div>
      <h1>My Orders</h1>
      {orders?.map(order => (
        <div key={order.id} className="order">
          <h3>Order #{order.id}</h3>
          <p>Status: {order.status}</p>
          <p>Total: ${order.totalCents / 100}</p>
          <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
          <div>
            {order.items.map(item => (
              <div key={item.id}>
                <span>{item.title} x{item.quantity}</span>
                <span>${item.priceCents / 100}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// Vendor orders
function VendorOrdersPage() {
  const { data: vendorOrders, isLoading, isError, error } = useVendorOrders()

  if (isLoading) return <div>Loading vendor orders...</div>
  if (isError) return <div>Error: {error?.message}</div>

  return (
    <div>
      <h1>Vendor Orders</h1>
      {vendorOrders?.map(order => (
        <div key={order.id} className="vendor-order">
          <h3>Order #{order.id}</h3>
          <p>Customer: {order.userId}</p>
          <p>Status: {order.status}</p>
          <p>Total: ${order.totalCents / 100}</p>
        </div>
      ))}
    </div>
  )
}

// Checkout
function CheckoutForm() {
  const { mutate: checkout, isPending, error } = useCheckout()
  const [shippingAddress, setShippingAddress] = useState<AddressDto>({
    firstName: '',
    lastName: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  })

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    checkout({ shippingAddr: shippingAddress }, {
      onSuccess: (order) => {
        console.log('Order created:', order.id)
        // Redirect to order confirmation page
      }
    })
  }

  return (
    <form onSubmit={handleCheckout}>
      <input
        value={shippingAddress.firstName}
        onChange={(e) => setShippingAddress({ ...shippingAddress, firstName: e.target.value })}
        placeholder="First Name"
        required
      />
      <input
        value={shippingAddress.lastName}
        onChange={(e) => setShippingAddress({ ...shippingAddress, lastName: e.target.value })}
        placeholder="Last Name"
        required
      />
      <input
        value={shippingAddress.street}
        onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
        placeholder="Street Address"
        required
      />
      <input
        value={shippingAddress.city}
        onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
        placeholder="City"
        required
      />
      <input
        value={shippingAddress.state}
        onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
        placeholder="State"
        required
      />
      <input
        value={shippingAddress.zipCode}
        onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
        placeholder="ZIP Code"
        required
      />
      <input
        value={shippingAddress.country}
        onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
        placeholder="Country"
        required
      />
      
      <button type="submit" disabled={isPending}>
        {isPending ? 'Processing...' : 'Checkout'}
      </button>
      {error && <div>Error: {error.message}</div>}
    </form>
  )
}

// Refund
function OrderActions({ orderId }: { orderId: string }) {
  const { mutate: refund, isPending, error } = useRefund()

  const handleRefund = () => {
    refund(orderId, {
      onSuccess: (refundData) => {
        console.log('Refund processed:', refundData.id)
        // Show success message
      }
    })
  }

  return (
    <div>
      <button onClick={handleRefund} disabled={isPending}>
        {isPending ? 'Processing Refund...' : 'Request Refund'}
      </button>
      {error && <div>Error: {error.message}</div>}
    </div>
  )
}

// Combined management
function OrdersManagement() {
  const {
    orders,
    isLoadingOrders,
    vendorOrders,
    isLoadingVendorOrders,
    checkout,
    isCheckingOut,
    refund,
    isRefunding
  } = useOrdersManagement()

  const {
    getPendingOrders,
    getFulfilledOrders,
    getTotalOrders,
    getTotalSpent,
    getRecentOrders
  } = useOrderStatusHelpers()

  return (
    <div>
      <h1>Orders Management</h1>
      <div>
        <h2>Statistics</h2>
        <p>Total Orders: {getTotalOrders()}</p>
        <p>Pending: {getPendingOrders().length}</p>
        <p>Fulfilled: {getFulfilledOrders().length}</p>
        <p>Total Spent: ${getTotalSpent() / 100}</p>
      </div>
      
      <div>
        <h2>Recent Orders</h2>
        {getRecentOrders(3).map(order => (
          <div key={order.id}>
            <span>#{order.id}</span>
            <span>{order.status}</span>
            <span>${order.totalCents / 100}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
*/
