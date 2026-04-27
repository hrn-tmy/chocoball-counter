interface FilterButtonProps {
  activeCount: number
  onClick: () => void
}

export function FilterButton({ activeCount, onClick }: FilterButtonProps) {
  const hasFilter = activeCount > 0
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs text-white cursor-pointer transition-colors ${hasFilter ? 'bg-brown-light' : 'bg-brown-card hover:bg-brown-light'}`}
    >
      <span>絞り込み</span>
      {hasFilter && (
        <span className="bg-white text-brown-dark rounded-full text-[10px] font-bold px-1.5 py-0.5 leading-none">
          {activeCount}
        </span>
      )}
    </button>
  )
}
