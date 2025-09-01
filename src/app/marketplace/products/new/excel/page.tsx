'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { H1 } from '@/shared/ui/components/typography'
import { Button } from '@/shared/ui/components/button'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { FileInput } from '@/shared/ui/components/file-input'

export default function ExcelUploadPage() {
  const router = useRouter()
  const [isUploading, setIsUploading] = useState(false)

  const handleFileChange = async (files: File[] | null) => {
    if (!files || files.length === 0) return

    const file = files[0]
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      toast.error('Пожалуйста, загрузите файл Excel (.xlsx или .xls)')
      return
    }

    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)

      // const response = await fetch('/api/marketplace/commodities/excel', {
      //   method: 'POST',
      //   body: formData,
      // })

      // if (!response.ok) {
      //   throw new Error('Ошибка при загрузке файла')
      // }

      toast.success('Файл успешно загружен')
      // router.push('/marketplace')
    } catch (error) {
      console.error(error)
      toast.error('Произошла ошибка при загрузке файла')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="container py-8">
      <H1>Загрузка товаров через Excel</H1>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Загрузка файла</CardTitle>
        </CardHeader>

        <CardContent>
          <FileInput
            onChange={handleFileChange}
            // TODO
            accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
            className="p-12"
          />

          <div className="flex justify-end gap-4 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isUploading}
            >
              Назад
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
