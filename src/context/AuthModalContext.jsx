import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// Controls the global login/signup modal so any trigger (navbar, mobile menu,
// footer…) can open it without prop-drilling.
const AuthModalContext = createContext(null)

export function AuthModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'

  const open = useCallback((nextMode = 'signin') => {
    setMode(nextMode)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({ isOpen, mode, open, close, setMode }),
    [isOpen, mode, open, close],
  )

  return <AuthModalContext.Provider value={value}>{children}</AuthModalContext.Provider>
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext)
  if (!ctx) throw new Error('useAuthModal must be used within an AuthModalProvider')
  return ctx
}
