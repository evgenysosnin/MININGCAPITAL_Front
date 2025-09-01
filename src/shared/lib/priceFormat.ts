export const priceFormat = (price: number, currency?: string) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: currency ?? 'RUB',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price)
}
