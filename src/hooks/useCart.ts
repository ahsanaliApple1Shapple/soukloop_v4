import useSWR from 'swr'
import { getCart, addItem, updateItem, removeItem } from '../services/cart.service'
import type { Cart, CartItem } from '../types/api'

// ===== CART HOOK =====
export function useCart() {
  const { data: cart, error, isLoading, mutate } = useSWR('/api/cart', async () => {
    const { data, error } = await getCart()
    if (error) {
      throw new Error(error.message)
    }
    return data
  })

  // Add item function
  const addItemToCart = async ({ productId, quantity }: { productId: string; quantity: number }) => {
    const { data, error } = await addItem({ productId, quantity })
    if (error) {
      throw new Error(error.message)
    }
    // Refresh cart
    await mutate()
    return data
  }

  // Update item function
  const updateCartItem = async ({ itemId, quantity }: { itemId: string; quantity: number }) => {
    const { data, error } = await updateItem(itemId, quantity)
    if (error) {
      throw new Error(error.message)
    }
    // Refresh cart
    await mutate()
    return data
  }

  // Remove item function
  const removeCartItem = async (itemId: string) => {
    const { error } = await removeItem(itemId)
    if (error) {
      throw new Error(error.message)
    }
    // Refresh cart
    await mutate()
  }

  // Clear cart function
  const clearCart = async () => {
    if (!cart?.items.length) return
    
    // Remove all items one by one
    const removePromises = cart.items.map(item => removeCartItem(item.id))
    
    try {
      await Promise.all(removePromises)
      console.log('Cart cleared successfully')
    } catch (error) {
      console.error('Clear cart failed:', error)
      throw error
    }
  }

  // Helper functions
  const getItemQuantity = (productId: string): number => {
    if (!cart?.items) return 0
    const item = cart.items.find(item => item.productId === productId)
    return item?.quantity || 0
  }

  const getTotalItems = (): number => {
    if (!cart?.items) return 0
    return cart.items.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = (): number => {
    if (!cart?.items) return 0
    return cart.items.reduce((total, item) => total + (item.priceCents * item.quantity), 0)
  }

  const isItemInCart = (productId: string): boolean => {
    if (!cart?.items) return false
    return cart.items.some(item => item.productId === productId)
  }

  return {
    // Cart data
    cart,
    isLoading,
    isError: !!error,
    error,

    // Actions
    addItem: (productId: string, quantity: number = 1) => 
      addItemToCart({ productId, quantity }),
    updateItem: (itemId: string, quantity: number) => 
      updateCartItem({ itemId, quantity }),
    removeItem: removeCartItem,
    clearCart,

    // Helper functions
    getItemQuantity,
    getTotalItems,
    getTotalPrice,
    isItemInCart
  }
}

// Example usage:
/*
import { useCart } from 'src/hooks/useCart'

function CartPage() {
  const {
    cart,
    isLoading,
    isError,
    error,
    addItem,
    updateItem,
    removeItem,
    clearCart,
    isAdding,
    isUpdating,
    isRemoving,
    getTotalItems,
    getTotalPrice,
    isItemInCart
  } = useCart()

  if (isLoading) return <div>Loading cart...</div>
  if (isError) return <div>Error: {error?.message}</div>

  return (
    <div>
      <h1>Shopping Cart</h1>
      <p>Items: {getTotalItems()}</p>
      <p>Total: ${getTotalPrice() / 100}</p>
      
      {cart?.items.map(item => (
        <div key={item.id} className="cart-item">
          <h3>{item.product.title}</h3>
          <p>Price: ${item.priceCents / 100}</p>
          <div>
            <button 
              onClick={() => updateItem(item.id, item.quantity - 1)}
              disabled={isUpdating}
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button 
              onClick={() => updateItem(item.id, item.quantity + 1)}
              disabled={isUpdating}
            >
              +
            </button>
          </div>
          <button 
            onClick={() => removeItem(item.id)}
            disabled={isRemoving}
          >
            Remove
          </button>
        </div>
      ))}
      
      <button onClick={() => clearCart()} disabled={isClearing}>
        Clear Cart
      </button>
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  const { addItem, isAdding, isItemInCart, getItemQuantity } = useCart()
  const quantity = getItemQuantity(product.id)
  const inCart = isItemInCart(product.id)

  return (
    <div className="product-card">
      <h3>{product.title}</h3>
      <p>${product.priceCents / 100}</p>
      
      {inCart ? (
        <div>
          <p>In cart: {quantity}</p>
          <button 
            onClick={() => addItem(product.id, quantity + 1)}
            disabled={isAdding}
          >
            Add More
          </button>
        </div>
      ) : (
        <button 
          onClick={() => addItem(product.id, 1)}
          disabled={isAdding}
        >
          Add to Cart
        </button>
      )}
    </div>
  )
}

function CartSummary() {
  const { getTotalItems, getTotalPrice, clearCart, isClearing } = useCart()

  return (
    <div className="cart-summary">
      <h2>Cart Summary</h2>
      <p>Total Items: {getTotalItems()}</p>
      <p>Total Price: ${getTotalPrice() / 100}</p>
      
      <button onClick={() => clearCart()} disabled={isClearing}>
        {isClearing ? 'Clearing...' : 'Clear Cart'}
      </button>
    </div>
  )
}
*/
