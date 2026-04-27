import { useState, useCallback } from 'react'
import { MainLayout } from '@/components/templates/MainLayout/MainLayout'
import { ModalShell } from '@/components/templates/ModalShell/ModalShell'
import { Header } from '@/components/organisms/Header/Header'
import { SummaryCard } from '@/components/organisms/SummaryCard/SummaryCard'
import { RecordList } from '@/components/organisms/RecordList/RecordList'
import { Pagination } from '@/components/organisms/Pagination/Pagination'
import { RecordForm } from '@/components/organisms/RecordForm/RecordForm'
import { FilterForm } from '@/components/organisms/FilterForm/FilterForm'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog/ConfirmDialog'
import { FilterButton } from '@/components/molecules/FilterButton/FilterButton'
import { PageInfo } from '@/components/molecules/PageInfo/PageInfo'
import { Toast } from '@/components/atoms/Toast/Toast'
import { useRecords } from '@/hooks/useRecords'
import { useSummary } from '@/hooks/useSummary'
import { useNicknames } from '@/hooks/useNicknames'
import { useFlavors } from '@/hooks/useFlavors'
import { useCreateRecord, useUpdateRecord, useDeleteRecord } from '@/hooks/useRecordMutations'
import { emptyFilter, countActiveFilters } from '@/types/record'
import type { Record, FilterState, RecordFormValues } from '@/types/record'

interface ToastState {
  message: string
  type: 'success' | 'error'
}

export function MainPage() {
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState<FilterState>(emptyFilter)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editRecord, setEditRecord] = useState<Record | undefined>()
  const [deleteRecord, setDeleteRecord] = useState<Record | undefined>()
  const [showFilterModal, setShowFilterModal] = useState(false)
  const [toast, setToast] = useState<ToastState | undefined>()

  const { data: recordsData } = useRecords(page, filter)
  const { data: summaryData } = useSummary()
  const { data: nicknamesData } = useNicknames()
  const { data: flavorsData } = useFlavors()

  const createMutation = useCreateRecord()
  const updateMutation = useUpdateRecord()
  const deleteMutation = useDeleteRecord()

  const nicknames = nicknamesData?.data ?? []
  const flavors = flavorsData?.data ?? []
  const records = recordsData?.data ?? []
  const total = recordsData?.total ?? 0
  const perPage = recordsData?.perPage ?? 20

  const showToast = useCallback((message: string, type: 'success' | 'error') => {
    setToast({ message, type })
  }, [])

  const handleCreate = (values: RecordFormValues) => {
    createMutation.mutate(values, {
      onSuccess: () => {
        setShowCreateModal(false)
        showToast('記録しました', 'success')
      },
      onError: (err) => showToast(err.message, 'error'),
    })
  }

  const handleUpdate = (values: RecordFormValues) => {
    if (!editRecord) return
    updateMutation.mutate({ id: editRecord.id, values }, {
      onSuccess: () => {
        setEditRecord(undefined)
        showToast('更新しました', 'success')
      },
      onError: (err) => showToast(err.message, 'error'),
    })
  }

  const handleDelete = () => {
    if (!deleteRecord) return
    deleteMutation.mutate(deleteRecord.id, {
      onSuccess: () => {
        setDeleteRecord(undefined)
        if (page > 1 && records.length === 1) setPage(p => p - 1)
        showToast('削除しました', 'success')
      },
      onError: (err) => showToast(err.message, 'error'),
    })
  }

  const handleApplyFilter = (f: FilterState) => {
    setFilter(f)
    setPage(1)
    setShowFilterModal(false)
  }

  const handleResetFilter = () => {
    setFilter(emptyFilter)
    setPage(1)
    setShowFilterModal(false)
  }

  const activeCount = countActiveFilters(filter)

  return (
    <>
      <MainLayout
        header={<Header onAddRecord={() => setShowCreateModal(true)} />}
      >
        {summaryData && <SummaryCard summary={summaryData} />}

        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xs opacity-70 tracking-widest">記録一覧</span>
            <FilterButton activeCount={activeCount} onClick={() => setShowFilterModal(true)} />
          </div>
          <PageInfo page={page} perPage={perPage} total={total} />
        </div>

        <RecordList
          records={records}
          onEdit={setEditRecord}
          onDelete={setDeleteRecord}
        />

        <Pagination page={page} total={total} onPageChange={setPage} />
      </MainLayout>

      {showCreateModal && (
        <ModalShell title="チョコボールを記録する" onClose={() => setShowCreateModal(false)}>
          <RecordForm
            mode="create"
            nicknames={nicknames}
            flavors={flavors}
            onSubmit={handleCreate}
            onCancel={() => setShowCreateModal(false)}
            isLoading={createMutation.isPending}
          />
        </ModalShell>
      )}

      {editRecord && (
        <ModalShell title="記録を編集する" onClose={() => setEditRecord(undefined)}>
          <RecordForm
            mode="edit"
            initialValues={{
              nicknameId: editRecord.nickname.id,
              flavorId: editRecord.flavor.id,
              angel: editRecord.angel,
              eatenAt: editRecord.eatenAt,
            }}
            nicknames={nicknames}
            flavors={flavors}
            onSubmit={handleUpdate}
            onCancel={() => setEditRecord(undefined)}
            isLoading={updateMutation.isPending}
          />
        </ModalShell>
      )}

      {showFilterModal && (
        <ModalShell title="絞り込み" onClose={() => setShowFilterModal(false)}>
          <FilterForm
            filter={filter}
            nicknames={nicknames}
            flavors={flavors}
            onApply={handleApplyFilter}
            onReset={handleResetFilter}
          />
        </ModalShell>
      )}

      {deleteRecord && (
        <ModalShell title="削除の確認" onClose={() => setDeleteRecord(undefined)}>
          <ConfirmDialog
            message={`「${deleteRecord.flavor.name}」の記録を削除しますか？`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteRecord(undefined)}
            isLoading={deleteMutation.isPending}
          />
        </ModalShell>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(undefined)}
        />
      )}
    </>
  )
}
