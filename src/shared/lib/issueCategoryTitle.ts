export const issueCategoryTitle = (title: string) => {
  switch (title) {
    case 'marketplace':
      return 'Маркетплейс'
    case 'logistics':
      return 'Логистика'
    case 'common':
      return 'Общий'
    case 'technical':
      return 'Техническая поддержка'
    case 'financial':
      return 'Финансовые вопросы'
    default:
      return title
  }
}
