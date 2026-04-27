interface FormAlertProps {
  message: string
  type: 'success' | 'error'
}

export function FormAlert({ message, type }: FormAlertProps) {
  const styles = type === 'success'
    ? 'border-green-400 text-green-300'
    : 'border-red-400 text-red-300'

  return (
    <div className={`border rounded-lg px-3 py-2 text-sm ${styles}`}>
      {message}
    </div>
  )
}
