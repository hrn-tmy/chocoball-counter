import { useState } from 'react'
import { FormField } from '@/components/molecules/FormField/FormField'
import { RadioGroup } from '@/components/molecules/RadioGroup/RadioGroup'
import { Select } from '@/components/atoms/Select/Select'
import { Input } from '@/components/atoms/Input/Input'
import { Button } from '@/components/atoms/Button/Button'
import { ANGEL_OPTIONS } from '@/lib/constants'
import type { RecordFormValues } from '@/types/record'
import type { Nickname } from '@/types/nickname'
import type { Flavor } from '@/types/flavor'
import type { Angel } from '@/types/angel'

interface RecordFormProps {
  mode: 'create' | 'edit'
  initialValues?: RecordFormValues
  nicknames: Nickname[]
  flavors: Flavor[]
  onSubmit: (values: RecordFormValues) => void
  onCancel: () => void
  isLoading: boolean
}

const defaultValues: RecordFormValues = {
  nicknameId: 0,
  flavorId: 0,
  angel: 'なし',
  eatenAt: '',
}

export function RecordForm({ mode, initialValues, nicknames, flavors, onSubmit, onCancel, isLoading }: RecordFormProps) {
  const [values, setValues] = useState<RecordFormValues>(initialValues ?? defaultValues)

  const set = <K extends keyof RecordFormValues>(key: K, value: RecordFormValues[K]) => {
    setValues(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(values)
  }

  const isValid = values.nicknameId > 0 && values.flavorId > 0 && values.eatenAt !== ''

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FormField label="だれが" htmlFor="nickname">
        <Select
          id="nickname"
          value={values.nicknameId}
          onChange={v => set('nicknameId', Number(v))}
          options={nicknames.map(n => ({ value: n.id, label: n.name }))}
          placeholder="選択してください"
        />
      </FormField>

      <FormField label="フレーバー" htmlFor="flavor">
        <Select
          id="flavor"
          value={values.flavorId}
          onChange={v => set('flavorId', Number(v))}
          options={flavors.map(f => ({ value: f.id, label: f.name }))}
          placeholder="選択してください"
        />
      </FormField>

      <RadioGroup
        label="エンゼル"
        name="angel"
        value={values.angel}
        options={ANGEL_OPTIONS}
        onChange={v => set('angel', v as Angel)}
      />

      <FormField label="食べた日" htmlFor="eatenAt">
        <Input id="eatenAt" type="date" value={values.eatenAt} onChange={v => set('eatenAt', v)} />
      </FormField>

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={!isValid || isLoading}>
          {mode === 'create' ? '記録する' : '更新する'}
        </Button>
        <Button variant="cancel" onClick={onCancel}>キャンセル</Button>
      </div>
    </form>
  )
}
