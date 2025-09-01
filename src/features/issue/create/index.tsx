'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/components/dialog'
import { Button } from '@/shared/ui/components/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/ui/components/form'
import { Input } from '@/shared/ui/components/input'
import { Textarea } from '@/shared/ui/components/textarea'
import { useState } from 'react'
import { toast } from 'sonner'
import { components } from '@/shared/models/api/types'
import { ISSUE_CATEGORIES } from '@/shared/models/constants'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/components/select'
import { issueCategoryTitle } from '@/shared/lib/issueCategoryTitle'

const formSchema = z.object({
  title: z.string().min(5, 'Минимум 5 символов').max(100, 'Максимум 100 символов'),
  description: z.string().min(10, 'Минимум 10 символов').max(500, 'Максимум 500 символов'),
  categoryId: z.string().min(1, 'Выберите категорию'),
})

type FormValues = z.infer<typeof formSchema>

type CreateIssueFormProps = {
  addIssue: (values: components['schemas']['IssueSchema']) => void
}

export const CreateIssueForm = ({ addIssue }: CreateIssueFormProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      categoryId: '',
    },
  })

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true)

    const body: components['schemas']['NewIssueSchema'] = {
      text: values.description,
      title: values.title,
      status: 'OPENED',
      categoryId: Number(values.categoryId),
    }

    try {
      const response = await fetch('/api/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error()
      }

      const data = await response.json()
      addIssue(data)
      setIsOpen(false)
      form.reset()
      toast.success('Ваше обращение успешно отправлено в поддержку')
    } catch {
      toast.error('Не удалось создать обращение')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>Создать обращение</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Создать обращение в поддержку</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Тема обращения</FormLabel>

                  <FormControl>
                    <Input placeholder="Введите тему обращения" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Описание проблемы</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Опишите вашу проблему подробнее"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Категория</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите категорию" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ISSUE_CATEGORIES.map((category) => (
                        <SelectItem key={category.id} value={category.id.toString()}>
                          {issueCategoryTitle(category.title)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Отправка...' : 'Отправить'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
