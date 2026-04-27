import { PER_PAGE } from '@/lib/constants'

interface PaginationProps {
  page: number
  total: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, total, onPageChange }: PaginationProps) {
  const totalPages = Math.ceil(total / PER_PAGE)
  if (totalPages <= 1) return null

  const pages = buildPages(page, totalPages)

  return (
    <div className="flex items-center justify-center gap-2 mt-5">
      <PageBtn disabled={page === 1} onClick={() => onPageChange(page - 1)}>‹</PageBtn>
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`dots-${i}`} className="text-sm opacity-50">…</span>
        ) : (
          <PageBtn key={p} active={p === page} onClick={() => onPageChange(p as number)}>
            {p}
          </PageBtn>
        )
      )}
      <PageBtn disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>›</PageBtn>
    </div>
  )
}

function buildPages(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 4) return [1, 2, 3, 4, 5, '…', total]
  if (current >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total]
  return [1, '…', current - 1, current, current + 1, '…', total]
}

interface PageBtnProps {
  active?: boolean
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}

function PageBtn({ active, disabled, onClick, children }: PageBtnProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg px-3.5 py-2 text-sm cursor-pointer transition-colors disabled:opacity-35 disabled:cursor-default text-white ${active ? 'bg-brown-light font-bold' : 'bg-brown-card hover:bg-brown-light'}`}
    >
      {children}
    </button>
  )
}
