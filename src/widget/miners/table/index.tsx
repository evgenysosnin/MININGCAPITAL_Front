'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/components/table'
import { useMinersStore } from '@/entities/miners/minersStore'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  SortingState,
} from '@tanstack/react-table'
import { useState, useMemo } from 'react'
import { ArrowUpDown, MoreHorizontal, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/components/dropdown-menu'
import { Button } from '@/shared/ui/components/button'
import { EditMinerDialog } from '@/features/miners/edit'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/shared/ui/components/hover-card'
import Image from 'next/image'
import { cn } from '@/shared/lib/utils'
import { Miner } from '@/entities/product'
import { RelativeTime } from '@/shared/ui/components/relative-time'
import Link from 'next/link'
dayjs.extend(relativeTime)

const getStatusColor = (status: string) => {
  switch (status) {
    case 'online':
      return 'text-green-500'
    case 'offline':
      return 'text-red-500'
    case 'warning':
      return 'text-yellow-500'
    default:
      return 'text-gray-500'
  }
}

export const MinersTable = () => {
  const { userMiners, deleteMiner } = useMinersStore()
  const [sorting, setSorting] = useState<SortingState>([])
  const [editingMiner, setEditingMiner] = useState<Miner | null>(null)
  const tableData = useMemo(() => userMiners.map((userMiner) => userMiner.miner), [userMiners])

  const columns: ColumnDef<Miner>[] = [
    {
      accessorKey: 'id',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            ID
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },
    },

    {
      accessorKey: 'name',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Имя
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },
      cell: ({ row }) => {
        const miner = row.original
        return (
          <HoverCard>
            <HoverCardTrigger asChild>
              <span
                className={cn({
                  // 'italic cursor-help': miner.images.length > 0,
                  'italic cursor-help': true,
                })}
              >
                {miner.name}
              </span>
            </HoverCardTrigger>

            {/* {miner.images && miner.images.length > 0 && ( */}
            <HoverCardContent className="flex justify-center items-center">
              <div className="relative w-40 h-40 bg-green-300">
                <Image src="/images/rig.jpeg" alt={miner.name} fill className="object-cover" />
              </div>
            </HoverCardContent>
            {/* )} */}
          </HoverCard>
        )
      },
    },

    {
      accessorKey: 'type',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Тип
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },
    },

    {
      accessorKey: 'hashrate',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Хешрейт
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },

      cell: ({ row }) => `${row.getValue('hashrate')} ${row.original.name}`,
    },

    {
      accessorKey: 'efficiency',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Мощность
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },
      cell: ({ row }) => `${row.getValue('efficiency')} J/TH`,
    },

    {
      accessorKey: 'temperature',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Температура
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },
      cell: ({ row }) => `${row.getValue('temperature')}°C`,
    },

    {
      accessorKey: 'status',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Статус
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },
      cell: ({ row }) => {
        const status = row.original.workingStatus
        return (
          <span className={getStatusColor(status)}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        )
      },
    },

    {
      accessorKey: 'lastConnect',

      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Подключение
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },

      cell: ({ row }) => <RelativeTime date={row.getValue('lastConnect')} />,
    },

    {
      accessorKey: 'pool',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Пул
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },
    },

    {
      accessorKey: 'datacenter',
      header: ({ column }) => {
        return (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-gray-500"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            ЦОД
            <ArrowUpDown className="h-4 w-4" />
          </div>
        )
      },
    },

    {
      id: 'actions',
      cell: ({ row }) => {
        const miner = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setEditingMiner(miner)}>
                Редактировать
              </DropdownMenuItem>

              <DropdownMenuItem
                className="text-red-600"
                onClick={() => {
                  deleteMiner(miner.id)
                }}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Удалить
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
    enableRowSelection: true,
  })

  return (
    <>
      <div className="overflow-hidden rounded-md border flex w-[calc(100vw_-_var(--sidebar-width)_-_theme(spacing.4)_*_2)] justify-center">
        <div className="overflow-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows?.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="whitespace-normal break-words">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    Нет данных.{' '}
                    <Link className="text-blue-500" href="/marketplace">
                      Перейти в магазин
                    </Link>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <EditMinerDialog
        miner={editingMiner}
        isOpen={Boolean(editingMiner)}
        onOpenChange={(open) => !open && setEditingMiner(null)}
      />
    </>
  )
}
