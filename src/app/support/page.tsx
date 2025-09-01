'use client'
import { useState, useEffect } from 'react'
import { H1 } from '@/shared/ui/components/typography'
import { CreateIssueForm } from '@/features/issue/create'
import { Card, CardContent } from '@/shared/ui/components/card'
import { IssueFilter } from '@/features/issue/filter'
import { IssueCard } from '@/features/issue/card'
import { toast } from 'sonner'
import { components } from '@/shared/models/api/types'
import {
  Dialog as AlertDialog,
  DialogContent as AlertDialogContent,
  DialogDescription as AlertDialogDescription,
  DialogFooter as AlertDialogFooter,
  DialogHeader as AlertDialogHeader,
  DialogTitle as AlertDialogTitle,
} from '@/shared/ui/components/dialog'
import { Button } from '@/shared/ui/components/button'
import { useProfile } from '@/shared/store/profileStore'
import { useIssueCommentsStore } from '@/shared/store/issueCommentsStore'
import { Role } from '@/shared/models/constants'

export default function SupportPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [issueToDelete, setIssueToDelete] = useState<number | null>(null)
  const [issues, setIssues] = useState<components['schemas']['IssueSchema'][]>([])
  const { role, id: userId } = useProfile()
  const { loadAllComments } = useIssueCommentsStore()

  const addIssue = (issue: components['schemas']['IssueSchema']) => {
    setIssues([...issues, issue])
    loadAllComments([issue.id])
  }

  const [selectedStatuses, setSelectedStatuses] = useState<
    components['schemas']['IssueStatusEnum'][]
  >(['OPENED', 'IN_WORK', 'CLOSED'])
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Wait for hydration
    if (!userId) return

    const fetchIssues = async () => {
      try {
        const response = await fetch('/api/issues')

        if (!response.ok) {
          throw new Error('Не удалось загрузить обращения')
        }

        const data = await response.json()

        const filtersByRole: Record<
          Role,
          (issues: components['schemas']['IssueSchema'][]) => components['schemas']['IssueSchema'][]
        > = {
          admin: (issues: components['schemas']['IssueSchema'][]) => issues,
          user: (issues: components['schemas']['IssueSchema'][]) =>
            issues.filter((issue) => issue.user.id === userId),
          support: (issues: components['schemas']['IssueSchema'][]) =>
            issues.filter((issue) => issue.category.title === 'common'),
          sales: (issues: components['schemas']['IssueSchema'][]) =>
            issues.filter((issue) => issue.category.title === 'marketplace'),
          logistics: (issues: components['schemas']['IssueSchema'][]) =>
            issues.filter((issue) => issue.category.title === 'logistics'),
        }

        const filterFn = filtersByRole[role as keyof typeof filtersByRole] || (() => [])
        const allIssues = filterFn(data)

        setIssues(allIssues)
        loadAllComments(allIssues.map(issue => issue.id))
      } catch {
        toast.error('Не удалось загрузить список обращений')
      } finally {
        setIsLoading(false)
      }
    }

    fetchIssues()
  }, [setIssues, role, userId, loadAllComments])

  const handleDelete = async (issueId: number) => {
    setIssueToDelete(issueId)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!issueToDelete) return

    try {
      const response = await fetch(`/api/issues/${issueToDelete}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Не удалось удалить обращение')
      }

      setIssues((issues) => issues.filter((issue) => issue.id !== issueToDelete))
      toast.success('Обращение удалено')
    } catch {
      toast.error('Не удалось удалить обращение')
    } finally {
      setIsDeleteDialogOpen(false)
      setIssueToDelete(null)
    }
  }

  const handleUpdate = async (
    issueId: number,
    title: string,
    text: string,
    categoryId: number,
    status: string,
  ) => {
    try {
      const body: components['schemas']['NewIssueSchema'] = {
        text,
        title,
        status: status as components['schemas']['IssueStatusEnum'],
        categoryId,
      }

      const response = await fetch(`/api/issues/${issueId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error('Не удалось обновить обращение')
      }

      const updatedIssue = await response.json()
      setIssues((issues) =>
        issues.map((issue) =>
          issue.id === issueId
            ? {
                ...issue,
                title: updatedIssue.title,
                text: updatedIssue.text,
                categoryId: updatedIssue.categoryId,
                status: updatedIssue.status,
              }
            : issue,
        ),
      )
    } catch (error) {
      toast.error('Не удалось обновить обращение')
      throw error
    }
  }

  const filteredAndSortedIssues = issues
    .filter((issue) => {
      // Фильтрация по статусу
      const statusMatch = selectedStatuses.includes(issue.status)

      // Фильтрация по поисковому запросу
      const searchMatch = searchQuery
        ? issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          issue.text.toLowerCase().includes(searchQuery.toLowerCase())
        : true

      return searchMatch && statusMatch
    })
    .sort((a, b) => {
      const dateA = new Date(a.dateCreate).getTime()
      const dateB = new Date(b.dateCreate).getTime()
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB
    })

  return (
    <div className="space-y-6 container">
      <div className="flex justify-between items-center">
        <H1>Поддержка</H1>
        <CreateIssueForm addIssue={addIssue} />
      </div>

      <div className="grid grid-cols gap-6">
        <IssueFilter
          selectedStatuses={selectedStatuses}
          onStatusChange={setSelectedStatuses}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="space-y-4">
          {isLoading ? (
            <Card>
              <CardContent className="py-8">
                <p className="text-center text-muted-foreground">Загрузка обращений...</p>
              </CardContent>
            </Card>
          ) : (
            <>
              {filteredAndSortedIssues.map((issue) => (
                <IssueCard
                  key={issue.id}
                  issue={issue}
                  onDelete={handleDelete}
                  onUpdate={handleUpdate}
                />
              ))}

              {filteredAndSortedIssues.length === 0 && (
                <Card>
                  <CardContent className="py-8">
                    <p className="text-center text-muted-foreground">
                      {issues.length === 0
                        ? 'У вас пока нет обращений'
                        : 'Нет обращений, соответствующих выбранным фильтрам'}
                    </p>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </div>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Удалить обращение</AlertDialogTitle>
            <AlertDialogDescription>
              Вы уверены, что хотите удалить это обращение? Это действие нельзя отменить.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Отмена
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Удалить
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
