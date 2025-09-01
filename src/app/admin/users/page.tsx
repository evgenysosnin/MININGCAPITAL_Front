'use client'

import { useEffect, useState } from 'react'
import { components } from '@/shared/models/api/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import Link from 'next/link'
import { Loader } from '@/shared/ui/components/loader'
import { PAGE_ITEM_SIZE } from '@/shared/models/constants'
import { Button } from '@/shared/ui/components/button'

type ListUsersSchema = components['schemas']['ListUsersSchema']

export default function UsersPage() {
  const [users, setUsers] = useState<ListUsersSchema[]>([])
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(`/api/admin/users?page=${page}&page_size=${PAGE_ITEM_SIZE}`)
        if (!response.ok) throw new Error('Failed to fetch users')
        const data = await response.json()
        setUsers(data)
      } catch (error) {
        console.error('Error fetching users:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchUsers()
  }, [page])

  if (isLoading) {
    return (
      <div className="flex justify-center items-center">
        <Loader />
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="flex gap-2 flex-col justify-center items-center">
        <p>Пользователи не найдены</p>
        <Button onClick={() => setPage(page - 1)} disabled={page === 1 || isLoading}>
          Назад
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Пользователи</h1>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,_minmax(300px,_1fr))] gap-4">
        {users.map((user) => (
          <Link key={user.id} href={`/admin/users/${user.id}`}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{user.email}</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="space-y-2">
                  <p>
                    <span className="font-medium">Имя:</span> {user.firstName || '-'}
                  </p>

                  <p>
                    <span className="font-medium">Фамилия:</span> {user.lastName || '-'}
                  </p>

                  <p>
                    <span className="font-medium">Отчество:</span> {user.middleName || '-'}
                  </p>

                  <p>
                    <span className="font-medium">Роли:</span>{' '}
                    {user.roles.map((role) => role.title).join(', ') || '-'}
                  </p>

                  <p className="text-sm text-gray-500">
                    Создан: {new Date(user.dateCreate).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6">
        <Button onClick={() => setPage(page - 1)} disabled={page === 1 || isLoading}>
          Назад
        </Button>

        <Button onClick={() => setPage(page + 1)} disabled={isLoading}>
          Вперёд
        </Button>
      </div>
    </div>
  )
}
