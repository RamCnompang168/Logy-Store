/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { api, tokenKey } from '../services/api'

const AppContext = createContext(null)
const themeKey = 'logy-store-theme'

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(themeKey) || 'light')
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey) || '')
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState(null)
  const [wishlist, setWishlist] = useState([])
  const [addresses, setAddresses] = useState([])
  const [ready, setReady] = useState(() => !localStorage.getItem(tokenKey))

  function clearSession() {
    localStorage.removeItem(tokenKey)
    setToken('')
    setUser(null)
    setCart(null)
    setWishlist([])
    setAddresses([])
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(themeKey, theme)
  }, [theme])

  useEffect(() => {
    if (!token) {
      return
    }

    const bootstrap = async () => {
      try {
        const [{ data: me }, { data: cartData }, { data: wishlistData }, { data: addressData }] = await Promise.all([
          api.get('/auth/me'),
          api.get('/cart'),
          api.get('/wishlist'),
          api.get('/addresses'),
        ])

        setUser(me.user)
        setCart(cartData.data)
        setWishlist(wishlistData.data)
        setAddresses(addressData.data)
      } catch {
        localStorage.removeItem(tokenKey)
        setToken('')
        setUser(null)
        setCart(null)
        setWishlist([])
        setAddresses([])
      } finally {
        setReady(true)
      }
    }

    bootstrap()
  }, [token])

  const requireAuth = (message = 'Please sign in to continue.') => {
    if (!(token || localStorage.getItem(tokenKey))) {
      toast.error(message)
      return false
    }

    return true
  }

  const refreshCart = async () => {
    if (!localStorage.getItem(tokenKey)) return
    const { data } = await api.get('/cart')
    setCart(data.data)
  }

  const refreshWishlist = async () => {
    if (!localStorage.getItem(tokenKey)) return
    const { data } = await api.get('/wishlist')
    setWishlist(data.data)
  }

  const refreshAddresses = async () => {
    if (!localStorage.getItem(tokenKey)) return
    const { data } = await api.get('/addresses')
    setAddresses(data.data)
  }

  const login = async (payload) => {
    const { data } = await api.post('/auth/login', payload)
    localStorage.setItem(tokenKey, data.token)
    setToken(data.token)
    setUser(data.user)
    await Promise.all([refreshCart(), refreshWishlist(), refreshAddresses()])
    toast.success(data.message || 'Welcome back!')
  }

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload)
    localStorage.setItem(tokenKey, data.token)
    setToken(data.token)
    setUser(data.user)
    await Promise.all([refreshCart(), refreshWishlist(), refreshAddresses()])
    toast.success(data.message || 'Account created!')
  }

  const logout = async () => {
    try {
      await api.post('/auth/logout')
    } catch {
      // ignore
    } finally {
      clearSession()
      toast.success('Logged out successfully.')
    }
  }

  const updateProfile = async (payload) => {
    if (!requireAuth()) return
    const { data } = await api.patch('/profile', payload)
    setUser(data.user)
    toast.success(data.message || 'Profile updated.')
  }

  const addToCart = async (productId, quantity = 1) => {
    if (!requireAuth('Please sign in to add items to your cart.')) return
    const { data } = await api.post('/cart/items', { product_id: productId, quantity })
    setCart(data.data)
    toast.success(data.message || 'Added to cart.')
  }

  const updateCartItem = async (itemId, quantity) => {
    if (!requireAuth('Please sign in to update your cart.')) return
    const { data } = await api.patch(`/cart/items/${itemId}`, { quantity })
    setCart(data.data)
    toast.success(data.message || 'Cart updated.')
  }

  const removeCartItem = async (itemId) => {
    if (!requireAuth('Please sign in to update your cart.')) return
    const { data } = await api.delete(`/cart/items/${itemId}`)
    setCart(data.data)
    toast.success(data.message || 'Item removed.')
  }

  const clearCart = async () => {
    if (!requireAuth('Please sign in to update your cart.')) return
    const { data } = await api.delete('/cart')
    setCart(data.data)
    toast.success(data.message || 'Cart cleared.')
  }

  const toggleWishlist = async (productId, isWishlisted = false) => {
    if (!requireAuth('Please sign in to manage your wishlist.')) return
    if (isWishlisted) {
      const { data } = await api.delete(`/wishlist/${productId}`)
      toast.success(data.message || 'Removed from wishlist.')
    } else {
      const { data } = await api.post('/wishlist', { product_id: productId })
      toast.success(data.message || 'Added to wishlist.')
    }

    await refreshWishlist()
  }

  const saveAddress = async (payload, addressId) => {
    if (!requireAuth('Please sign in to manage addresses.')) return null
    const { data } = addressId
      ? await api.patch(`/addresses/${addressId}`, payload)
      : await api.post('/addresses', payload)
    await refreshAddresses()
    toast.success(data.message || 'Address saved.')
    return data.data
  }

  const placeOrder = async (payload) => {
    if (!requireAuth('Please sign in to place an order.')) return null
    const { data } = await api.post('/checkout/place-order', payload)
    await refreshCart()
    toast.success(data.message || 'Order placed.')
    return data.data
  }

  const value = {
    theme,
    setTheme,
    token,
    user,
    cart,
    wishlist,
    addresses,
    ready,
    isAuthenticated: Boolean(token),
    isAdmin: user?.role === 'admin',
    canManage: ['admin', 'staff'].includes(user?.role),
    login,
    register,
    logout,
    updateProfile,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart,
    toggleWishlist,
    saveAddress,
    placeOrder,
    refreshCart,
    refreshWishlist,
    refreshAddresses,
    setUser,
    setCart,
    setWishlist,
    setAddresses,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error('useApp must be used inside AppProvider')
  }

  return context
}
