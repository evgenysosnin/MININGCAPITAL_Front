'use client'

import { ReactNode, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useProfile } from '@/shared/store/profileStore'
import { Text } from '@/shared/ui/components/typography'
import { Button } from '@/shared/ui/components/button'
import { cn } from '@/shared/lib/utils'
import {
  LayoutDashboard,
  User,
  Settings,
  Monitor,
  HardDrive,
  Wallet,
  ShoppingCart,
  Truck,
  Package,
  HeadphonesIcon,
  Menu,
  Box,
  User2,
  BarChart,
  NotebookTabs,
} from 'lucide-react'
import { Sheet, SheetContent } from '@/shared/ui/components/sheet'
import { useBtcPrice } from '@/shared/store/btcPriceStore'
import { priceFormat } from '@/shared/lib/priceFormat'
import { roleToText } from '@/shared/lib/roleToText'
import { Loader } from '@/shared/ui/components/loader'
import { Role } from '@/shared/models/constants'

type Keys =
  | 'dashboard'
  | 'profile'
  | 'admin'
  | 'monitoring'
  | 'miners'
  | 'payments'
  | 'marketplace'
  | 'logistics'
  | 'containers'
  | 'support'
  | 'uiKit'
  | 'users'
  | 'statistics'
  | 'directory'

type Route = {
  key: Keys
  url: string
  icon: ReactNode
  label: string
  roles?: Array<Role>
}

const allRoutes: Record<Keys, Route> = {
  dashboard: {
    key: 'dashboard',
    url: '/',
    icon: <LayoutDashboard className="h-4 w-4" />,
    label: 'Главная',
    roles: ['admin', 'user', 'support'],
  },
  profile: {
    key: 'profile',
    url: '/profile',
    icon: <User className="h-4 w-4" />,
    label: 'Профиль',
    roles: ['admin', 'user', 'support', 'sales', 'logistics'],
  },
  monitoring: {
    key: 'monitoring',
    url: '/monitoring',
    icon: <Monitor className="h-4 w-4" />,
    label: 'Мониторинг майнера',
    roles: ['user'],
  },
  miners: {
    key: 'miners',
    url: '/miners',
    icon: <HardDrive className="h-4 w-4" />,
    label: 'Мои майнеры',
    roles: ['user'],
  },
  payments: {
    key: 'payments',
    url: '/payments',
    icon: <Wallet className="h-4 w-4" />,
    label: 'Платежи',
    roles: ['user'],
  },
  marketplace: {
    key: 'marketplace',
    url: '/marketplace',
    icon: <ShoppingCart className="h-4 w-4" />,
    label: 'Маркетплейс',
    roles: ['admin', 'user', 'sales'],
  },
  logistics: {
    key: 'logistics',
    url: '/logistics',
    icon: <Truck className="h-4 w-4" />,
    label: 'Логистика',
    roles: ['admin'],
  },
  containers: {
    key: 'containers',
    url: '/containers',
    icon: <Package className="h-4 w-4" />,
    label: 'Продажа контейнеров',
    roles: ['user'],
  },
  support: {
    key: 'support',
    url: '/support',
    icon: <HeadphonesIcon className="h-4 w-4" />,
    label: 'Служба поддержки',
    roles: ['user', 'support', 'admin', 'sales', 'logistics'],
  },
  admin: {
    key: 'admin',
    url: '/admin',
    icon: <Settings className="h-4 w-4" />,
    label: 'Админ панель',
    roles: ['admin'],
  },
  uiKit: {
    key: 'uiKit',
    url: '/ui-kit',
    icon: <Box className="h-4 w-4" />,
    label: 'UI kit',
    roles: ['admin'],
  },
  users: {
    key: 'users',
    url: '/admin/users',
    icon: <User2 className="h-4 w-4" />,
    label: 'Все пользователи',
    roles: ['admin'],
  },
  statistics: {
    key: 'statistics',
    url: '/statistics',
    icon: <BarChart className="h-4 w-4" />,
    label: 'Статистика',
    roles: ['admin', 'support', 'sales', 'logistics'],
  },
  directory: {
    key: 'directory',
    url: '/directory',
    icon: <NotebookTabs className="h-4 w-4" />,
    label: 'Справочник',
    roles: ['admin', 'support', 'sales', 'logistics'],
  },
}

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { push } = useRouter()
  const { email, firstName, lastName, middleName, balance, currency, role } = useProfile()
  const { price: BTCPrice } = useBtcPrice()

  const getSelectedKey = () => {
    if (pathname === '/') return allRoutes.dashboard.key
    if (pathname.startsWith('/monitoring')) return allRoutes.monitoring.key
    if (pathname.startsWith('/miners')) return allRoutes.miners.key
    if (pathname.startsWith('/payments')) return allRoutes.payments.key
    if (pathname.startsWith('/marketplace')) return allRoutes.marketplace.key
    if (pathname.startsWith('/logistics')) return allRoutes.logistics.key
    if (pathname.startsWith('/containers')) return allRoutes.containers.key
    if (pathname.startsWith('/support')) return allRoutes.support.key
    if (pathname.startsWith('/profile')) return allRoutes.profile.key
    if (pathname === '/admin') return allRoutes.admin.key
    if (pathname.startsWith('/ui-kit')) return allRoutes.uiKit.key
    if (pathname.startsWith('/admin/users')) return allRoutes.users.key
    if (pathname.startsWith('/statistics')) return allRoutes.statistics.key
    if (pathname.startsWith('/directory')) return allRoutes.directory.key
    return ''
  }

  const selectedKey = getSelectedKey()

  const availableRoutes = Object.values(allRoutes).filter((route) => {
    if (!role) return false
    return route.roles?.includes(role)
  })

  // Check the role
  const isAuthPath = pathname.startsWith('/auth')

  const SidebarContent = () => (
    <>
      <div className="h-16 flex items-center justify-center border-b flex-col">
        <div className="text-xl font-bold">Logo</div>
        <div>{roleToText(role)}</div>
      </div>

      <nav className="flex-1 py-4 w-[var(--sidebar-width)]">
        {availableRoutes.map(({ key, url, icon, label }) => (
          <Link
            key={key}
            href={url}
            className={cn(
              'flex items-center gap-2 px-4 py-2 text-sm transition-colors hover:bg-accent',
              selectedKey === key && 'bg-accent',
            )}
          >
            {icon}
            {label}
          </Link>
        ))}
      </nav>
    </>
  )

  const userName = [lastName, firstName, middleName, email].filter(Boolean).join(' ')

  return (
    <div className="flex [--sidebar-width:_theme(spacing.64)]">
      {/* Sidebar */}
      {!isAuthPath && (
        <aside className="hidden md:flex flex-col w-64 border-r">
          <SidebarContent />
        </aside>
      )}

      {/* Mobile navigation */}
      {!isAuthPath && <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>}

      {/* Main content */}
      <div
        className={cn(
          '[--header-height:_theme(spacing.16)] [--main-height:_calc(100vh_-_var(--header-height))]',
          'flex-1',
        )}
      >
        <header className="h-[var(--header-height)] border-b flex items-center justify-between px-4">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>

          {Boolean(BTCPrice) ? (
            <p className="ml-2 hidden lg:block">
              Цена биткоина: <span className="text-green-800 font-bold">${BTCPrice}</span>
            </p>
          ) : (
            <Loader />
          )}

          {Boolean(balance) && Boolean(email) && (
            <p className="hidden sm:block text-sm lg:text-md">
              Баланс Аккаунта:{' '}
              <span className="text-green-700">{priceFormat(balance, currency)}</span>
            </p>
          )}

          <div>
            {userName ? (
              <div className="truncate max-w-sm inline-block">
                <Link href="/profile" className="flex flex-col">
                  <Text>{userName}</Text>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button onClick={() => push('/auth/register')} variant="link">
                  Зарегистрироваться
                </Button>

                <Button onClick={() => push('/auth/login')}>Войти</Button>
              </div>
            )}
          </div>
        </header>

        <main className="p-4 min-h-[var(--main-height)] flex justify-center">{children}</main>
      </div>
    </div>
  )
}
