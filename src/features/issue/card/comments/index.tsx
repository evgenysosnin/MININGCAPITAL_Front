'use client'
import { toast } from 'sonner'
import { useState } from 'react'
import { components } from '@/shared/models/api/types'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/shared/ui/components/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/ui/components/dialog'
import { Textarea } from '@/shared/ui/components/textarea'
import { useIssueCommentsStore } from '@/shared/store/issueCommentsStore'

type CommentsProps = {
  isCommentsDialogOpen: boolean
  setIsCommentsDialogOpen: (isCommentsDialogOpen: boolean) => void
  issue: components['schemas']['IssueSchema']
}

export const Comments = ({
  isCommentsDialogOpen,
  issue,
  setIsCommentsDialogOpen,
}: CommentsProps) => {
  const { comments, isLoading, addComment } = useIssueCommentsStore()
  const issueComments = comments[issue.id] || []
  const isLoadingComments = isLoading[issue.id] || false
  const [newComment, setNewComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddComment = async () => {
    setIsSubmitting(true)
    try {
      const body: components['schemas']['NewIssueCommentSchema'] = {
        text: newComment,
        status: 'PUBLISHED',
      }

      const response = await fetch(`/api/issues/${issue.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!response.ok) throw new Error('Failed to add comment')
      const data = await response.json()
      addComment(issue.id, data)
      setNewComment('')
      toast.success('Комментарий добавлен')
    } catch {
      toast.error('Не удалось добавить комментарий')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="ml-auto"
        onClick={() => {
          setIsCommentsDialogOpen(true)
        }}
      >
        <MessageCircle className="h-4 w-4 mr-2" />
        {isLoadingComments ? (
          'Загрузка...'
        ) : (
          <>Комментарии {issueComments.length > 0 && `(${issueComments.length})`}</>
        )}
      </Button>

      <Dialog open={isCommentsDialogOpen} onOpenChange={setIsCommentsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Комментарии</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-4 max-h-[400px] overflow-y-auto">
              {isLoadingComments ? (
                <p className="text-center text-muted-foreground">Загрузка комментариев...</p>
              ) : issueComments.length === 0 ? (
                <p className="text-center text-muted-foreground">Нет комментариев</p>
              ) : (
                issueComments.map((comment) => (
                  <div key={comment.id} className="p-3 rounded-lg bg-muted">
                    <p className="text-sm whitespace-pre-wrap">{comment.text}</p>

                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-muted-foreground">
                        {comment.user?.email || 'Аноним'}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        {new Date(comment.dateCreate).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-2">
              <Textarea
                placeholder="Написать комментарий..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
              />

              <div className="flex justify-end">
                <Button
                  onClick={handleAddComment}
                  disabled={isSubmitting || newComment.trim().length === 0}
                >
                  Отправить
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
