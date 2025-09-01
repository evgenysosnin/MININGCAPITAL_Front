'use client'
import { Card, CardContent } from '@/shared/ui/components/card'
import { Label } from '@/shared/ui/components/label'
import { Checkbox } from '@/shared/ui/components/checkbox'
import { Input } from '@/shared/ui/components/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/components/select'
import { ISSUE_STATUSES } from '@/shared/models/constants'

type IssueStatus = typeof ISSUE_STATUSES[number]

type FilterProps = {
  onSearchChange: (query: string) => void
  onSortChange: (order: 'asc' | 'desc') => void
  onStatusChange: (statuses: IssueStatus[]) => void
  searchQuery: string
  selectedStatuses: IssueStatus[]
  sortOrder: 'asc' | 'desc'
}

const statusOptions: Array<{
  value: IssueStatus
  label: string
}> = [
  { value: 'OPENED', label: 'Новые' },
  { value: 'IN_WORK', label: 'В работе' },
  { value: 'CLOSED', label: 'Решённые' },
]

export const IssueFilter = ({
  selectedStatuses,
  onStatusChange,
  sortOrder,
  onSortChange,
  searchQuery,
  onSearchChange,
}: FilterProps) => {
  const handleStatusToggle = (status: IssueStatus) => {
    if (selectedStatuses.includes(status)) {
      onStatusChange(selectedStatuses.filter((s) => s !== status))
    } else {
      onStatusChange([...selectedStatuses, status])
    }
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-4">
          <Label>Поиск</Label>

          <Input
            placeholder="Поиск по заголовку и описанию"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="space-y-4">
          <Label>Статус обращения</Label>

          <div className="space-y-2">
            {statusOptions.map((status) => (
              <div key={status.value} className="flex items-center space-x-2">
                <Checkbox
                  id={status.value}
                  checked={selectedStatuses.includes(status.value)}
                  onCheckedChange={() => handleStatusToggle(status.value)}
                />
                <Label htmlFor={status.value}>{status.label}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Label>Сортировка по дате</Label>

          <Select value={sortOrder} onValueChange={(value: 'asc' | 'desc') => onSortChange(value)}>
            <SelectTrigger>
              <SelectValue placeholder="Выберите порядок сортировки" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="desc">Сначала новые</SelectItem>
              <SelectItem value="asc">Сначала старые</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
