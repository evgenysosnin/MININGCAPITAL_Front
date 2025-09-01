import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/components/button'
import { FileIcon, UploadCloud, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

interface FileInputProps {
  onChange: (files: File[] | null) => void
  value?: string[]
  className?: string
  accept?: string
  multiple?: boolean
  showPreview?: boolean
}

export const FileInput = ({
  onChange,
  value,
  className,
  accept = 'image/*',
  multiple = true,
  showPreview = true,
}: FileInputProps) => {
  const [previews, setPreviews] = useState<string[]>(value || [])
  const [files, setFiles] = useState<File[]>([])

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (!multiple) {
        acceptedFiles = [acceptedFiles[0]]
      }

      setFiles(acceptedFiles)
      onChange(acceptedFiles)

      if (showPreview && accept.includes('image')) {
        const newPreviews = acceptedFiles.map(file => URL.createObjectURL(file))
        setPreviews(newPreviews)
      }
    },
    [onChange, multiple, showPreview, accept],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept.split(',').reduce((acc, curr) => ({ ...acc, [curr.trim()]: [] }), {}),
    multiple,
  })

  const handleDelete = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index)
    setFiles(newFiles)

    if (showPreview && accept.includes('image')) {
      const newPreviews = previews.filter((_, i) => i !== index)
      setPreviews(newPreviews)
    }

    onChange(newFiles.length ? newFiles : null)
  }

  const renderContent = () => {
    if (files.length > 0) {
      if (showPreview && accept.includes('image')) {
        return (
          <div className="grid grid-cols-2 gap-4">
            {previews.map((preview, index) => (
              <div key={index} className="relative aspect-video">
                <Image src={preview} alt={`Preview ${index + 1}`} fill className="object-contain rounded-lg" />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="absolute bottom-2 right-2"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(index)
                  }}
                >
                  Удалить
                </Button>
              </div>
            ))}
          </div>
        )
      }

      return (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 border rounded-lg"
            >
              <div className="flex items-center gap-2">
                <FileIcon className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm">{file.name}</span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  handleDelete(index)
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )
    }

    return (
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <UploadCloud className="h-8 w-8" />
        <div className="text-sm">
          {isDragActive ? (
            <p>Перетащите файлы сюда</p>
          ) : (
            <p>
              Перетащите файлы сюда или{' '}
              <span className="text-primary font-medium">выберите файлы</span>
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        'border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors hover:border-primary',
        isDragActive && 'border-primary bg-primary/5',
        className,
      )}
    >
      <input {...getInputProps()} />
      {renderContent()}
    </div>
  )
}
