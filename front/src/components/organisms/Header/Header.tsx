import { Button } from '@/components/atoms/Button/Button'

interface HeaderProps {
  onAddRecord: () => void
}

export function Header({ onAddRecord }: HeaderProps) {
  return (
    <header className="bg-brown-main px-5 py-3.5 flex items-center justify-between shadow-md">
      <h1 className="text-lg font-bold tracking-wide text-white">🍫 chocoball counter</h1>
      <Button onClick={onAddRecord}>＋ 記録する</Button>
    </header>
  )
}
