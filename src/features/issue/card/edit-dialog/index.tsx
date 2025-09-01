import { components } from '@/shared/models/api/types'
import { Button } from '@/shared/ui/components/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/ui/components/dialog'
import { Input } from '@/shared/ui/components/input'
import { Label } from '@/shared/ui/components/label'
import { Textarea } from '@/shared/ui/components/textarea'
import { useState } from 'react'
import { toast } from 'sonner'
import { ISSUE_CATEGORIES, ISSUE_STATUSES } from '@/shared/models/constants'
import { useProfile } from '@/shared/store/profileStore'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/components/select'
import { issueCategoryTitle } from '@/shared/lib/issueCategoryTitle'

type Props = {
  issue: components['schemas']['IssueSchema']
  onUpdate: (
    issueId: number,
    title: string,
    text: string,
    categoryId: number,
    status: string,
  ) => Promise<void>
  isEditDialogOpen: boolean
  setIsEditDialogOpen: (isEditDialogOpen: boolean) => void
}

export const EditDialog = ({ issue, onUpdate, isEditDialogOpen, setIsEditDialogOpen }: Props) => {
  const [editTitle, setEditTitle] = useState(issue.title)
  const [editDescription, setEditDescription] = useState(issue.text)
  const [editCategoryId, setEditCategoryId] = useState(issue.categoryId?.toString() || '')
  const [editStatus, setEditStatus] = useState<string>(issue.status)
  const { role } = useProfile()
  const canChangeStatus = role !== 'user'

  const handleEdit = async () => {
    try {
      await onUpdate(issue.id, editTitle, editDescription, Number(editCategoryId), editStatus)
      setIsEditDialogOpen(false)
      toast.success('Обращение обновлено')
    } catch {
      toast.error('Не удалось обновить обращение')
    }
  }

  const getStatusLabel = (status: components['schemas']['IssueStatusEnum']): string => {
    switch (status) {
      case 'OPENED':
        return 'Новое'
      case 'IN_WORK':
        return 'В работе'
      case 'CLOSED':
        return 'Решено'
      case 'DELETED':
        return 'Удалено'
      default:
        return 'Неизвестно'
    }
  }

  return (
    <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Редактировать обращение</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Заголовок</Label>
            <Input id="title" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Описание</Label>

            <Textarea
              id="description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              rows={5}
            />
          </div>

          <div className="space-y-2">
            <Label>Категория</Label>
            <Select value={editCategoryId} onValueChange={setEditCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder="Выберите категорию" />
              </SelectTrigger>

              <SelectContent>
                {ISSUE_CATEGORIES.map((category) => (
                  <SelectItem key={category.id} value={category.id.toString()}>
                    {issueCategoryTitle(category.title)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {canChangeStatus && (
            <div className="space-y-2">
              <Label>Статус</Label>
              <Select
                value={editStatus}
                onValueChange={(value: components['schemas']['IssueStatusEnum']) =>
                  setEditStatus(value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите статус" />
                </SelectTrigger>

                <SelectContent>
                  {ISSUE_STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {getStatusLabel(status)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Отмена
            </Button>

            <Button onClick={handleEdit}>Сохранить</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
