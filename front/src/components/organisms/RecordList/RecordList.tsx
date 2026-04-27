import { RecordRow } from '@/components/molecules/RecordRow/RecordRow'
import type { Record } from '@/types/record'

interface RecordListProps {
  records: Record[]
  onEdit: (record: Record) => void
  onDelete: (record: Record) => void
}

export function RecordList({ records, onEdit, onDelete }: RecordListProps) {
  if (records.length === 0) {
    return (
      <div className="text-center py-10 opacity-50 text-sm">
        記録がありません
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {records.map(record => (
        <RecordRow
          key={record.id}
          record={record}
          onEdit={() => onEdit(record)}
          onDelete={() => onDelete(record)}
        />
      ))}
    </div>
  )
}
