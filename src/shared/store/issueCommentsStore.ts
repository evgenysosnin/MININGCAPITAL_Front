import { create } from 'zustand'
import { components } from '@/shared/models/api/types'
import { toast } from 'sonner'

type IssueComment = components['schemas']['IssueCommentSchema']

interface IssueCommentsStore {
  comments: Record<number, IssueComment[]>
  isLoading: Record<number, boolean>
  setComments: (issueId: number, comments: IssueComment[]) => void
  addComment: (issueId: number, comment: IssueComment) => void
  setIsLoading: (issueId: number, isLoading: boolean) => void
  loadIssueComments: (issueId: number) => Promise<void>
  loadAllComments: (issueIds: number[]) => Promise<void>
}

export const useIssueCommentsStore = create<IssueCommentsStore>((set) => ({
  comments: {},
  isLoading: {},

  setComments: (issueId, comments) =>
    set((state) => ({
      comments: {
        ...state.comments,
        [issueId]: comments,
      },
    })),

  addComment: (issueId, comment) =>
    set((state) => ({
      comments: {
        ...state.comments,
        [issueId]: [...(state.comments[issueId] || []), comment],
      },
    })),

  setIsLoading: (issueId, isLoading) =>
    set((state) => ({
      isLoading: {
        ...state.isLoading,
        [issueId]: isLoading,
      },
    })),

  loadIssueComments: async (issueId) => {
    set((state) => ({
      isLoading: { ...state.isLoading, [issueId]: true },
    }))

    try {
      const response = await fetch(`/api/issues/${issueId}/comments`)
      if (!response.ok) throw new Error('Failed to load comments')
      const data = await response.json()

      set((state) => ({
        comments: { ...state.comments, [issueId]: data },
        isLoading: { ...state.isLoading, [issueId]: false },
      }))
    } catch {
      set((state) => ({
        isLoading: { ...state.isLoading, [issueId]: false },
      }))
      toast.error('Не удалось загрузить комментарии')
    }
  },

  loadAllComments: async (issueIds) => {
    set((state) => ({
      isLoading: issueIds.reduce((acc, id) => ({ ...acc, [id]: true }), state.isLoading),
    }))

    try {
      const promises = issueIds.map(async (issueId) => {
        const response = await fetch(`/api/issues/${issueId}/comments`)
        if (!response.ok) throw new Error(`Failed to load comments for issue ${issueId}`)
        const data = await response.json()
        return { issueId, comments: data }
      })

      const results = await Promise.allSettled(promises)
      const newComments: Record<number, IssueComment[]> = {}

      results.forEach((result, index) => {
        const issueId = issueIds[index]
        if (result.status === 'fulfilled') {
          newComments[issueId] = result.value.comments
        }
      })

      set((state) => ({
        comments: { ...state.comments, ...newComments },
        isLoading: issueIds.reduce((acc, id) => ({ ...acc, [id]: false }), state.isLoading),
      }))
    } catch {
      set((state) => ({
        isLoading: issueIds.reduce((acc, id) => ({ ...acc, [id]: false }), state.isLoading),
      }))
      toast.error('Не удалось загрузить комментарии')
    }
  },
}))
