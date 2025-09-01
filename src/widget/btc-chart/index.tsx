'use client'
import { useEffect, useRef, memo } from 'react'
import { Card } from '@/shared/ui/components/card'

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Open Source widget
    TradingView: any
  }
}

const TradingViewWidget = memo(() => {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/tv.js'
    script.async = true
    script.onload = () => {
      if (container.current && window.TradingView) {
        new window.TradingView.widget({
          container_id: container.current.id,
          symbol: 'BINANCE:BTCUSDT',
          interval: '1D',
          timezone: 'Etc/UTC',
          theme: 'light',
          style: '1',
          locale: 'en',
          toolbar_bg: '#f1f3f6',
          enable_publishing: false,
          hide_side_toolbar: false,
          allow_symbol_change: true,
          details: true,
          hotlist: true,
          calendar: true,
          show_popup_button: true,
          popup_width: '1000',
          popup_height: '650',
          height: 500,
          width: '100%',
        })
      }
    }
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  return (
    <Card>
      <div id="tradingview_btc_chart" ref={container} />
    </Card>
  )
})

TradingViewWidget.displayName = 'TradingViewWidget'

export const BTCChart = () => {
  return (
    <div className="w-full h-[600px]">
      <TradingViewWidget />
    </div>
  )
}
