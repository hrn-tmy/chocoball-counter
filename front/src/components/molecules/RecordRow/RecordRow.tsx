import { Badge } from '@/components/atoms/Badge/Badge'
import type { Record } from '@/types/record'

interface RecordRowProps {
  record: Record
  onEdit: () => void
  onDelete: () => void
}

export function RecordRow({ record, onEdit, onDelete }: RecordRowProps) {
  const dateShort = record.eatenAt.slice(5)

  return (
    <div className="bg-brown-card rounded-xl px-3.5 py-3 flex items-center gap-2.5 shadow-sm">
      <span className="text-xs opacity-70 w-9 shrink-0">{dateShort}</span>
      <span className="text-sm font-bold w-12 shrink-0 truncate">{record.nickname.name}</span>
      <span className="text-sm flex-1 truncate">{record.flavor.name}</span>
      <Badge angel={record.angel} />
      <button type="button" onClick={onEdit} className="text-base opacity-50 hover:opacity-100 transition-opacity p-1 cursor-pointer" aria-label="編集">✏️</button>
      <button type="button" onClick={onDelete} className="text-base opacity-50 hover:opacity-100 transition-opacity p-1 cursor-pointer" aria-label="削除">🗑</button>
    </div>
  )
}
