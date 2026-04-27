import { Button } from '@/components/atoms/Button/Button'

interface ConfirmDialogProps {
  message: string
  onConfirm: () => void
  onCancel: () => void
  isLoading: boolean
}

export function ConfirmDialog({ message, onConfirm, onCancel, isLoading }: ConfirmDialogProps) {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-white/90">{message}</p>
      <div className="flex gap-2">
        <Button variant="danger" onClick={onConfirm} disabled={isLoading}>削除する</Button>
        <Button variant="cancel" onClick={onCancel}>キャンセル</Button>
      </div>
    </div>
  )
}
