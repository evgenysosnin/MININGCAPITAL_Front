import { Role } from '@/shared/models/constants'

const roleToTextMap: Record<Role, string> = {
  admin: 'Администратор',
  user: 'Пользователь',
  support: 'Менеджер поддержки',
  sales: 'Менеджер по продажам',
  logistics: 'Менеджер по логистике',
}

export const roleToText = (role: Role) => {
  return roleToTextMap[role]
}
