'use client'

import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

export function RelativeTime({ date }: { date: string | number | Date }) {
  const [text, setText] = useState('')

  useEffect(() => {
    setText(dayjs(date).fromNow())
  }, [date])

  return <>{text}</>
}
