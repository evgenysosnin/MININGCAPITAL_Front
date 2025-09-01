'use client'
import { useProfile } from '@/shared/store/profileStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { RadioGroup, RadioGroupItem } from '@/shared/ui/components/radio-group'
import { Label } from '@/shared/ui/components/label'

export const ChangeRoleForm = () => {
  const { role, setProfile } = useProfile()

  const handleRoleChange = (newRole: 'admin' | 'user') => {
    setProfile({ role: newRole })
  }

// FIXME apply for User card
  return (
    <Card isAnimated>
      <CardHeader>
        <CardTitle>Роль пользователя</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          defaultValue={role || 'user'}
          onValueChange={(value) => handleRoleChange(value as 'admin' | 'user')}
          className="flex flex-col space-y-1"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="user" id="user" />
            <Label htmlFor="user">Пользователь</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="admin" id="admin" />
            <Label htmlFor="admin">Администратор</Label>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  )
}
