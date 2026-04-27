import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createRecord, updateRecord, deleteRecord } from '@/lib/records'
import type { RecordFormValues } from '@/types/record'

export function useCreateRecord() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (values: RecordFormValues) => createRecord(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
    },
  })
}

export function useUpdateRecord() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, values }: { id: number; values: RecordFormValues }) =>
      updateRecord(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
    },
  })
}

export function useDeleteRecord() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteRecord(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
    },
  })
}
