import { useEffect } from 'react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const styles = type === 'success'
    ? 'border-green-400 text-green-300'
    : 'border-red-400 text-red-300'

  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 border rounded-xl bg-brown-dark/95 px-5 py-3 text-sm font-bold shadow-lg z-50 whitespace-nowrap ${styles}`}>
      {message}
    </div>
  )
}
