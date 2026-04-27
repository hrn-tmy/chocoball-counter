import { useState } from 'react'
import { DateRangeField } from '@/components/molecules/DateRangeField/DateRangeField'
import { CheckboxGroup } from '@/components/molecules/CheckboxGroup/CheckboxGroup'
import { Button } from '@/components/atoms/Button/Button'
import { ANGEL_OPTIONS } from '@/lib/constants'
import type { FilterState } from '@/types/record'
import type { Nickname } from '@/types/nickname'
import type { Flavor } from '@/types/flavor'
import type { Angel } from '@/types/angel'

interface FilterFormProps {
  filter: FilterState
  nicknames: Nickname[]
  flavors: Flavor[]
  onApply: (filter: FilterState) => void
  onReset: () => void
}

export function FilterForm({ filter, nicknames, flavors, onApply, onReset }: FilterFormProps) {
  const [local, setLocal] = useState<FilterState>(filter)

  const set = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setLocal(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="flex flex-col gap-4">
      <DateRangeField
        label="日付"
        from={local.dateFrom}
        to={local.dateTo}
        onFromChange={v => set('dateFrom', v)}
        onToChange={v => set('dateTo', v)}
      />

      <CheckboxGroup
        label="だれが"
        options={nicknames.map(n => ({ value: n.id, label: n.name }))}
        selected={local.nicknameIds}
        onChange={v => set('nicknameIds', v as number[])}
      />

      <CheckboxGroup
        label="フレーバー"
        options={flavors.map(f => ({ value: f.id, label: f.name }))}
        selected={local.flavorIds}
        onChange={v => set('flavorIds', v as number[])}
      />

      <CheckboxGroup
        label="エンゼル"
        options={ANGEL_OPTIONS}
        selected={local.angels}
        onChange={v => set('angels', v as Angel[])}
      />

      <div className="flex gap-2 pt-2">
        <Button onClick={() => onApply(local)}>適用する</Button>
        <Button variant="cancel" onClick={onReset}>リセット</Button>
      </div>
    </div>
  )
}
