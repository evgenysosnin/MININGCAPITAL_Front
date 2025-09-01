'use client'
import { syncProfileStore } from '@/shared/lib/syncProfile'
import { useProfile } from '@/shared/store/profileStore'
import { Loader } from '@/shared/ui/components/loader'
import { H2 } from '@/shared/ui/components/typography'
import AccountBalance from '@/widget/account-balance'
import { BTCChart } from '@/widget/btc-chart'
import { BTCLifetimeRate } from '@/widget/btc-lifetime-rate'
import { HashRateChart } from '@/widget/hashrate-chart'
import { CurrencyDistribution } from '@/widget/miners/CurrencyDistribution'
import { GeneratedCrypto } from '@/widget/miners/GeneratedCrypto'
import { WorkingMiners } from '@/widget/miners/WorkingMiners'
import { useEffect, useState } from 'react'

export default function Home() {
  const { syncRole, setProfile } = useProfile()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    syncProfileStore(setProfile, syncRole).finally(() => setIsLoading(false))
  }, [setProfile, syncRole])

  if (isLoading) {
    return <Loader />
  }

  return (
    <div className="flex flex-col gap-4 container">
      <H2>Главная</H2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <GeneratedCrypto />
        <WorkingMiners />
        <AccountBalance className="bg-green-100/20" />
      </div>

      <CurrencyDistribution />
      <BTCLifetimeRate className="flex-1" />
      <HashRateChart className="h-[600px]" />
      <BTCChart />
    </div>
  )
}
