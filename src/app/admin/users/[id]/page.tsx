'use client'

import { useEffect, useState } from 'react'
import { components } from '@/shared/models/api/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { useParams, useRouter } from 'next/navigation'
import { Loader } from '@/shared/ui/components/loader'
import { Button } from '@/shared/ui/components/button'
import { Trash2, ArrowLeft, Edit2, Save } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/ui/components/alert-dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/components/select'
import { Input } from '@/shared/ui/components/input'
import { Text } from '@/shared/ui/components/typography'
import { USER_ROLES } from '@/shared/models/constants'

type ListUsersSchema = components['schemas']['ListUsersSchema']

export default function UserPage() {
  const { id } = useParams()
  const router = useRouter()
  const [user, setUser] = useState<ListUsersSchema | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedUser, setEditedUser] = useState<Partial<ListUsersSchema>>({})

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`/api/admin/users/${id}`)
        if (!response.ok) throw new Error('Failed to fetch user')
        const data = await response.json()
        setUser(data)
        setEditedUser({
          firstName: data.firstName,
          lastName: data.lastName,
          middleName: data.middleName,
        })
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }

    fetchUser()
  }, [id])

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete user')

      router.push('/admin/users')
    } catch (error) {
      console.error('Error deleting user:', error)
    }
  }

  const handleSave = async () => {
    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editedUser),
      })

      if (!response.ok) throw new Error('Failed to update user')

      const updatedUser = await response.json()
      setUser(updatedUser)
      setIsEditing(false)
    } catch (error) {
      console.error('Error updating user:', error)
    }
  }

  const handleRoleChange = async (roleId: string) => {
    try {
      if (user?.roles?.[0]) {
        await fetch(`/api/admin/users/${id}/roles/${user.roles[0].id}`, {
          method: 'DELETE',
        })
      }

      const body: components['schemas']['NewUserRoleSchema'] = {
        roleId: parseInt(roleId),
      }

      const response = await fetch(`/api/admin/users/${id}/roles`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      if (!response.ok) throw new Error('Failed to update role')

      const userResponse = await fetch(`/api/admin/users/${id}`)
      if (!userResponse.ok) throw new Error('Failed to fetch updated user')
      const updatedUser = await userResponse.json()
      setUser(updatedUser)
    } catch (error) {
      console.error('Error updating role:', error)
    }
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center">
        <Loader />
      </div>
    )
  }

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <Button variant="outline" onClick={router.back}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Назад
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Информация о пользователе</CardTitle>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                if (isEditing) {
                  handleSave()
                } else {
                  setIsEditing(true)
                }
              }}
            >
              {isEditing ? <Save className="h-4 w-4" /> : <Edit2 className="h-4 w-4" />}
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="icon">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Удалить пользователя?</AlertDialogTitle>

                  <AlertDialogDescription>
                    Это действие нельзя отменить. Пользователь будет удален безвозвратно.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel>Отмена</AlertDialogCancel>

                  <AlertDialogAction
                    onClick={handleDelete}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Удалить
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <div>
              <Text className="font-medium">Email</Text>
              <p>{user.email}</p>
            </div>

            <div>
              <Text className="font-medium">Имя</Text>
              {isEditing ? (
                <Input
                  value={editedUser.firstName || ''}
                  onChange={(e) => setEditedUser({ ...editedUser, firstName: e.target.value })}
                  placeholder="Введите имя"
                />
              ) : (
                <p>{user.firstName || '-'}</p>
              )}
            </div>

            <div>
              <Text className="font-medium">Фамилия</Text>
              {isEditing ? (
                <Input
                  value={editedUser.lastName || ''}
                  onChange={(e) => setEditedUser({ ...editedUser, lastName: e.target.value })}
                  placeholder="Введите фамилию"
                />
              ) : (
                <p>{user.lastName || '-'}</p>
              )}
            </div>

            <div>
              <Text className="font-medium">Отчество</Text>
              {isEditing ? (
                <Input
                  value={editedUser.middleName || ''}
                  onChange={(e) => setEditedUser({ ...editedUser, middleName: e.target.value })}
                  placeholder="Введите отчество"
                />
              ) : (
                <p>{user.middleName || '-'}</p>
              )}
            </div>

            <div>
              <Text className="font-medium">Роль</Text>

              <Select value={user.roles[0]?.id.toString()} onValueChange={handleRoleChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Выберите роль" />
                </SelectTrigger>

                <SelectContent>
                  {USER_ROLES.map((role) => (
                    <SelectItem key={role.id} value={role.id.toString()}>
                      {role.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Text className="font-medium">Дата создания</Text>
              <p>{new Date(user.dateCreate).toLocaleString()}</p>
            </div>

            <div>
              <Text className="font-medium">Дата обновления</Text>
              <p>{new Date(user.dateUpdate).toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
