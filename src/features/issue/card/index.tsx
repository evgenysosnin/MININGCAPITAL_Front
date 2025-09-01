'use client'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/shared/ui/components/card'
import { Badge, BadgeProps } from '@/shared/ui/components/badge'
import { Button } from '@/shared/ui/components/button'
import { Separator } from '@/shared/ui/components/separator'
import { useState } from 'react'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/components/dropdown-menu'
import { Comments } from './comments'
import { EditDialog } from './edit-dialog'
import { components } from '@/shared/models/api/types'
import { ISSUE_CATEGORIES } from '@/shared/models/constants'
import { issueCategoryTitle } from '@/shared/lib/issueCategoryTitle'
import { Text } from '@/shared/ui/components/typography'
import { useProfile } from '@/shared/store/profileStore'
import Link from 'next/link'

type IssueCardProps = {
  issue: components['schemas']['IssueSchema']
  onDelete: (issueId: number) => void
  onUpdate: (
    issueId: number,
    title: string,
    text: string,
    categoryId: number,
    status: string,
  ) => Promise<void>
}

export const IssueCard = ({ issue, onDelete, onUpdate }: IssueCardProps) => {
  const [isCommentsDialogOpen, setIsCommentsDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { role } = useProfile()

  const handleEditClick = () => {
    setIsDropdownOpen(false)
    setIsEditDialogOpen(true)
  }

  const handleDeleteClick = () => {
    setIsDropdownOpen(false)
    onDelete(issue.id)
  }

  const badgeVariant = (
    status: components['schemas']['IssueSchema']['status'],
  ): BadgeProps['variant'] => {
    switch (status) {
      case 'OPENED':
        return 'default'
      case 'IN_WORK':
        return 'destructive'
      case 'CLOSED':
        return 'outline'
      case 'DELETED':
        return 'outline'
      default:
        return 'default'
    }
  }

  const badgeLabel = (status: components['schemas']['IssueSchema']['status']): string => {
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

  const category = ISSUE_CATEGORIES.find((cat) => cat.id === issue.categoryId)

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <CardTitle>{issue.title}</CardTitle>
            {category && (
              <p className="text-sm text-muted-foreground">
                Категория:{' '}
                <Text className="font-bold text-primary">{issueCategoryTitle(category.title)}</Text>
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={badgeVariant(issue.status)}>{badgeLabel(issue.status)}</Badge>

            <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleEditClick}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Редактировать
                </DropdownMenuItem>

                <DropdownMenuItem onClick={handleDeleteClick} className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Удалить
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{issue.text}</p>

        <div className="flex flex-col gap-1 mt-2">
          {role !== 'user' && issue.user?.email && (
            <p className="text-xs text-muted-foreground">
              Создал:{' '}
              <Link href={`/admin/users/${issue.user.id}`}>
                <Text className="font-medium text-green-700">{issue.user.email}</Text>
              </Link>
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            {new Date(issue.dateCreate).toLocaleString()}
          </p>
        </div>
      </CardContent>

      <Separator />

      <CardFooter className="pt-6">
        <div className="flex items-center gap-6">
          <Comments
            isCommentsDialogOpen={isCommentsDialogOpen}
            issue={issue}
            setIsCommentsDialogOpen={setIsCommentsDialogOpen}
          />
        </div>
      </CardFooter>

      <EditDialog
        issue={issue}
        onUpdate={onUpdate}
        isEditDialogOpen={isEditDialogOpen}
        setIsEditDialogOpen={setIsEditDialogOpen}
      />
    </Card>
  )
}
