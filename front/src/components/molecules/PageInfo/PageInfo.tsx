interface PageInfoProps {
  page: number
  perPage: number
  total: number
}

export function PageInfo({ page, perPage, total }: PageInfoProps) {
  const from = total === 0 ? 0 : (page - 1) * perPage + 1
  const to = Math.min(page * perPage, total)
  return (
    <span className="text-xs opacity-60">{from}–{to} / {total}件</span>
  )
}
