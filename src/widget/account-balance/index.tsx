'use client'

import { priceFormat } from '@/shared/lib/priceFormat'
import { cn } from '@/shared/lib/utils'
import { useProfile } from '@/shared/store/profileStore'
import React, { FC } from 'react'

type Props = {
  className?: string
}

const AccountBalance: FC<Props> = ({ className }) => {
  const { balance, currency } = useProfile()

  return (
    <div className={cn('p-4 border rounded-md bg-white', className)}>
      <h3 className="text-lg font-bold text-gray-700">Баланс аккауна</h3>

      <p className="mt-2 text-xl font-semibold text-green-700">{priceFormat(balance, currency)}</p>
    </div>
  )
}

export default AccountBalance
