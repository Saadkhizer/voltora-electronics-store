import { createContext, useContext, useMemo, useState } from 'react'

// Lightweight cart store shared across the app (navbar badge + product cards).
// Kept in-memory only — no persistence — which is plenty for a demo storefront.
const CartContext = createContext(null)

export function CartProvider({ children }) {
  // items: { [productId]: { product, qty } }
  const [items, setItems] = useState({})

  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev[product.id]
      return {
        ...prev,
        [product.id]: {
          product,
          qty: existing ? existing.qty + 1 : 1,
        },
      }
    })
  }

  const removeFromCart = (productId) => {
    setItems((prev) => {
      const next = { ...prev }
      delete next[productId]
      return next
    })
  }

  const value = useMemo(() => {
    const list = Object.values(items)
    const count = list.reduce((sum, line) => sum + line.qty, 0)
    const total = list.reduce((sum, line) => sum + line.qty * line.product.price, 0)
    return { items, list, count, total, addToCart, removeFromCart }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
