import { H1 } from '@/shared/ui/components/typography'
import { MinersTable } from '@/widget/miners/table'
import { WorkingStatusChart } from '@/widget/miners/working-status'

export default function MinersPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-5">
        <H1 className="text-2xl font-bold">Мои Майнеры</H1>
      </div>

      <div className="space-y-6">
        <MinersTable />
        <WorkingStatusChart />
      </div>
    </div>
  )
}
