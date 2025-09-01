'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/ui/components/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/ui/components/form'
import { Input } from '@/shared/ui/components/input'
import { Button } from '@/shared/ui/components/button'
import { MINING_POOLS } from '@/shared/models/crypto'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/components/select'
import { useMinersStore } from '@/entities/miners/minersStore'
import { toast } from 'sonner'
import { useEffect } from 'react'
import { Miner, MinerWorkingStatus } from '@/entities/product'

type EditMinerDialogProps = {
  miner: Miner | null
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export const schema = z.object({
  id: z.number(),
  temperature: z.number(),
  name: z.string(),
  efficiency: z.number(),
  workingStatus: z.enum(MinerWorkingStatus),
  lastConnect: z.string(),
  pool: z.enum(MINING_POOLS),
  datacenter: z.string(),
})


export const EditMinerDialog = ({ miner, isOpen, onOpenChange }: EditMinerDialogProps) => {
  const { updateMiner } = useMinersStore()

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  })

  // set form default values
  useEffect(() => {
    if (miner) {
      form.reset(miner)
    }
  }, [miner, form])

  const onSubmit = (values: z.infer<typeof schema>) => {
    try {
      updateMiner(values)
      toast.success('Майнер успешно обновлен')
      onOpenChange(false)
    } catch (error) {
      toast.error('Ошибка при обновлении майнера')
      console.error(error)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Редактировать майнер &quot;{miner?.name}&quot;</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Имя</FormLabel>

                  <FormControl>
                    <Input {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="temperature"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Температура</FormLabel>

                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="efficiency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Эффективность</FormLabel>

                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="workingStatus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Статус работы</FormLabel>

                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите статус" />
                      </SelectTrigger>
                    </FormControl>

                    <SelectContent>
                      {Object.values(MinerWorkingStatus).map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="pool"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Пул</FormLabel>

                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите пул" />
                      </SelectTrigger>
                    </FormControl>

                    <SelectContent>
                      {MINING_POOLS.map((pool) => (
                        <SelectItem key={pool} value={pool}>
                          {pool}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="datacenter"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ЦОД</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Отмена
              </Button>
              <Button type="submit">Сохранить</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
