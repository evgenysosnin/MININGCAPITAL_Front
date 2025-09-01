import cn from 'classnames'
import { Loader2 } from 'lucide-react'


export const Loader = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex justify-center items-center', className)}>
      <Loader2 className="h-4 w-4 animate-spin" />
    </div>
  )
}
