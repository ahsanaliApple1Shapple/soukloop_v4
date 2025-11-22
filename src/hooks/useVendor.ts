import useSWR from 'swr'
import { enableVendor, myProducts, myOrders } from '../services/vendors.service'
import { useAuth } from './useAuth'
import type { Vendor, Product, Order } from '../types/api'

// ===== VENDOR HOOK =====
export function useVendor() {
  const { user } = useAuth()

  // Check if user is a seller
  const isSeller = user?.roles.includes('SELLER') || false

  // Vendor profile query (only if user is a seller)
  const { data: vendorProfile, error: profileError, isLoading: isLoadingProfile, mutate: mutateProfile } = useSWR(
    isSeller ? '/api/vendor/profile' : null,
    async () => {
      // This would typically fetch the vendor profile
      // For now, return a mock profile based on user data
      if (!user) throw new Error('User not authenticated')
      
      return {
        id: user.id,
        userId: user.id,
        storeName: 'My Store',
        slug: 'my-store',
        kycStatus: 'PENDING' as const,
        commissionBps: 250,
        createdAt: new Date().toISOString()
      } as Vendor
    }
  )

  // My products query
  const { data: myProductsData, error: productsError, isLoading: isLoadingProducts, mutate: mutateProducts } = useSWR(
    isSeller ? '/api/vendor/products' : null,
    async () => {
      const { data, error } = await myProducts()
      if (error) {
        throw new Error(error.message)
      }
      return data
    }
  )

  // My orders query
  const { data: myOrdersData, error: ordersError, isLoading: isLoadingOrders, mutate: mutateOrders } = useSWR(
    isSeller ? '/api/vendor/orders' : null,
    async () => {
      const { data, error } = await myOrders()
      if (error) {
        throw new Error(error.message)
      }
      return data
    }
  )

  // Enable vendor function
  const enableVendorAction = async (storeName: string) => {
    const { data, error } = await enableVendor(storeName)
    if (error) {
      throw new Error(error.message)
    }
    // Update vendor profile
    if (data) {
      await mutateProfile(data)
    }
    return data
  }

  return {
    // Vendor profile
    vendorProfile,
    isLoadingProfile,
    isErrorProfile: !!profileError,
    profileError,

    // Enable vendor
    enableVendor: enableVendorAction,

    // My products
    myProducts: myProductsData,
    isLoadingProducts,
    isErrorProducts: !!productsError,
    productsError,

    // My orders
    myOrders: myOrdersData,
    isLoadingOrders,
    isErrorOrders: !!ordersError,
    ordersError,

    // Combined states
    isSeller,
    isAnyLoading: isLoadingProfile || isLoadingProducts || isLoadingOrders
  }
}

// ===== VENDOR ANALYTICS HOOK =====
export function useVendorAnalytics() {
  const { myProducts, myOrders } = useVendor()

  const getTotalProducts = () => myProducts?.length || 0
  const getActiveProducts = () => myProducts?.filter(p => p.isActive).length || 0
  const getTotalOrders = () => myOrders?.length || 0
  const getPendingOrders = () => myOrders?.filter(o => o.status === 'PENDING').length || 0
  const getFulfilledOrders = () => myOrders?.filter(o => o.status === 'FULFILLED').length || 0
  const getTotalRevenue = () => {
    if (!myOrders) return 0
    return myOrders
      .filter(o => o.status === 'FULFILLED')
      .reduce((total, order) => total + order.totalCents, 0)
  }
  const getAverageOrderValue = () => {
    const fulfilledOrders = myOrders?.filter(o => o.status === 'FULFILLED') || []
    if (fulfilledOrders.length === 0) return 0
    return getTotalRevenue() / fulfilledOrders.length
  }

  const getLowStockProducts = (threshold: number = 10) => {
    return myProducts?.filter(p => p.stock < threshold) || []
  }

  const getRecentOrders = (limit: number = 5) => {
    if (!myOrders) return []
    return myOrders
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  }

  const getOrdersByStatus = (status: Order['status']) => {
    return myOrders?.filter(o => o.status === status) || []
  }

  return {
    getTotalProducts,
    getActiveProducts,
    getTotalOrders,
    getPendingOrders,
    getFulfilledOrders,
    getTotalRevenue,
    getAverageOrderValue,
    getLowStockProducts,
    getRecentOrders,
    getOrdersByStatus
  }
}

// ===== VENDOR DASHBOARD HOOK =====
export function useVendorDashboard() {
  const {
    vendorProfile,
    myProducts,
    myOrders,
    isLoadingProfile,
    isLoadingProducts,
    isLoadingOrders,
    isSeller
  } = useVendor()

  const {
    getTotalProducts,
    getActiveProducts,
    getTotalOrders,
    getPendingOrders,
    getFulfilledOrders,
    getTotalRevenue,
    getAverageOrderValue,
    getLowStockProducts,
    getRecentOrders
  } = useVendorAnalytics()

  const isLoading = isLoadingProfile || isLoadingProducts || isLoadingOrders

  const dashboard = {
    // Profile info
    vendorProfile,
    isSeller,
    
    // Statistics
    totalProducts: getTotalProducts(),
    activeProducts: getActiveProducts(),
    totalOrders: getTotalOrders(),
    pendingOrders: getPendingOrders(),
    fulfilledOrders: getFulfilledOrders(),
    totalRevenue: getTotalRevenue(),
    averageOrderValue: getAverageOrderValue(),
    
    // Data
    products: myProducts || [],
    orders: myOrders || [],
    lowStockProducts: getLowStockProducts(),
    recentOrders: getRecentOrders(),
    
    // Loading states
    isLoading
  }

  return dashboard
}

// Example usage:
/*
import { useVendor, useVendorAnalytics, useVendorDashboard } from 'src/hooks/useVendor'

// Vendor profile and management
function VendorProfile() {
  const {
    vendorProfile,
    isLoadingProfile,
    isErrorProfile,
    enableVendor,
    isEnabling,
    isSeller
  } = useVendor()

  if (isLoadingProfile) return <div>Loading vendor profile...</div>
  if (isErrorProfile) return <div>Error loading profile</div>

  if (!isSeller) {
    return (
      <div>
        <h2>Become a Vendor</h2>
        <button onClick={() => enableVendor('My Store')} disabled={isEnabling}>
          {isEnabling ? 'Enabling...' : 'Enable Vendor Account'}
        </button>
      </div>
    )
  }

  return (
    <div>
      <h2>Vendor Profile</h2>
      <p>Store: {vendorProfile?.storeName}</p>
      <p>KYC Status: {vendorProfile?.kycStatus}</p>
      <p>Commission: {vendorProfile?.commissionBps / 100}%</p>
    </div>
  )
}

// Vendor products
function VendorProducts() {
  const {
    myProducts,
    isLoadingProducts,
    isErrorProducts,
    productsError
  } = useVendor()

  if (isLoadingProducts) return <div>Loading products...</div>
  if (isErrorProducts) return <div>Error: {productsError?.message}</div>

  return (
    <div>
      <h2>My Products ({myProducts?.length || 0})</h2>
      {myProducts?.map(product => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>Price: ${product.priceCents / 100}</p>
          <p>Stock: {product.stock}</p>
          <p>Status: {product.isActive ? 'Active' : 'Inactive'}</p>
        </div>
      ))}
    </div>
  )
}

// Vendor orders
function VendorOrders() {
  const {
    myOrders,
    isLoadingOrders,
    isErrorOrders,
    ordersError
  } = useVendor()

  if (isLoadingOrders) return <div>Loading orders...</div>
  if (isErrorOrders) return <div>Error: {ordersError?.message}</div>

  return (
    <div>
      <h2>Vendor Orders ({myOrders?.length || 0})</h2>
      {myOrders?.map(order => (
        <div key={order.id}>
          <h3>Order #{order.id}</h3>
          <p>Customer: {order.userId}</p>
          <p>Status: {order.status}</p>
          <p>Total: ${order.totalCents / 100}</p>
          <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  )
}

// Vendor analytics
function VendorAnalytics() {
  const {
    getTotalProducts,
    getActiveProducts,
    getTotalOrders,
    getPendingOrders,
    getFulfilledOrders,
    getTotalRevenue,
    getAverageOrderValue,
    getLowStockProducts,
    getRecentOrders
  } = useVendorAnalytics()

  return (
    <div>
      <h2>Vendor Analytics</h2>
      <div className="stats-grid">
        <div className="stat">
          <h3>Products</h3>
          <p>Total: {getTotalProducts()}</p>
          <p>Active: {getActiveProducts()}</p>
        </div>
        <div className="stat">
          <h3>Orders</h3>
          <p>Total: {getTotalOrders()}</p>
          <p>Pending: {getPendingOrders()}</p>
          <p>Fulfilled: {getFulfilledOrders()}</p>
        </div>
        <div className="stat">
          <h3>Revenue</h3>
          <p>Total: ${getTotalRevenue() / 100}</p>
          <p>Average Order: ${getAverageOrderValue() / 100}</p>
        </div>
        <div className="stat">
          <h3>Inventory</h3>
          <p>Low Stock: {getLowStockProducts().length}</p>
        </div>
      </div>
    </div>
  )
}

// Vendor dashboard
function VendorDashboard() {
  const {
    vendorProfile,
    isSeller,
    totalProducts,
    activeProducts,
    totalOrders,
    pendingOrders,
    fulfilledOrders,
    totalRevenue,
    averageOrderValue,
    products,
    orders,
    lowStockProducts,
    recentOrders,
    isLoading
  } = useVendorDashboard()

  if (isLoading) return <div>Loading dashboard...</div>

  if (!isSeller) {
    return (
      <div>
        <h1>Vendor Dashboard</h1>
        <p>You need to become a vendor to access this dashboard.</p>
      </div>
    )
  }

  return (
    <div>
      <h1>Vendor Dashboard</h1>
      <div className="dashboard-grid">
        <div className="overview">
          <h2>Overview</h2>
          <p>Store: {vendorProfile?.storeName}</p>
          <p>KYC: {vendorProfile?.kycStatus}</p>
        </div>
        
        <div className="stats">
          <h2>Statistics</h2>
          <p>Products: {totalProducts} ({activeProducts} active)</p>
          <p>Orders: {totalOrders} ({pendingOrders} pending, {fulfilledOrders} fulfilled)</p>
          <p>Revenue: ${totalRevenue / 100}</p>
          <p>Avg Order: ${averageOrderValue / 100}</p>
        </div>
        
        <div className="alerts">
          <h2>Alerts</h2>
          {lowStockProducts.length > 0 && (
            <p>⚠️ {lowStockProducts.length} products are low on stock</p>
          )}
        </div>
        
        <div className="recent-orders">
          <h2>Recent Orders</h2>
          {recentOrders.map(order => (
            <div key={order.id}>
              <span>#{order.id}</span>
              <span>{order.status}</span>
              <span>${order.totalCents / 100}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
*/
