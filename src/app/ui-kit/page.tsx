'use client'
import { Button } from '@/shared/ui/components/button'
import { H1, H2, H3, H4, H5, Text } from '@/shared/ui/components/typography'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/shared/ui/components/card'
import { Badge } from '@/shared/ui/components/badge'
import { Checkbox } from '@/shared/ui/components/checkbox'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/components/dialog'
import { Input } from '@/shared/ui/components/input'
import { Label } from '@/shared/ui/components/label'
import { Separator } from '@/shared/ui/components/separator'
import { Skeleton } from '@/shared/ui/components/skeleton'
import { Slider } from '@/shared/ui/components/slider'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from '@/shared/ui/components/tooltip'
import { Sheet, SheetContent, SheetTrigger } from '@/shared/ui/components/sheet'
import { useState } from 'react'

const UIKitPage = () => {
  const [sliderValue, setSliderValue] = useState([50])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  return (
    <div className="space-y-12 p-6 container">
      <H1>UI Kit</H1>

      <section className="space-y-4">
        <H2>Типография</H2>
        <div className="space-y-2">
          <H1>Заголовок 1</H1>
          <H2>Заголовок 2</H2>
          <H3>Заголовок 3</H3>
          <H4>Заголовок 4</H4>
          <H5>Заголовок 5</H5>
          <Text>Обычный текст</Text>
        </div>
      </section>

      <section className="space-y-4">
        <H2>Кнопки</H2>
        <div className="flex flex-wrap gap-4">
          <Button variant="default">Default</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
      </section>

      <section className="space-y-4">
        <H2>Карточки</H2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Заголовок карточки</CardTitle>
              <CardDescription>Описание карточки</CardDescription>
            </CardHeader>
            <CardContent>
              <Text>Содержимое карточки</Text>
            </CardContent>
            <CardFooter>
              <Button>Действие</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <H2>Бейджи</H2>
        <div className="flex flex-wrap gap-4">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </section>

      <section className="space-y-4">
        <H2>Элементы форм</H2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" placeholder="example@mail.com" />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="terms" />
              <Label htmlFor="terms">Принять условия</Label>
            </div>

            <div className="space-y-2">
              <Label>Слайдер</Label>
              <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <H2>Диалоги</H2>
        <div className="flex gap-4">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>Открыть диалог</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Заголовок диалога</DialogTitle>
              </DialogHeader>
              <div className="py-4">
                <Text>Содержимое диалогового окна</Text>
              </div>
            </DialogContent>
          </Dialog>

          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline">Открыть сайдбар</Button>
            </SheetTrigger>
            <SheetContent>
              <Text>Содержимое сайдбара</Text>
            </SheetContent>
          </Sheet>
        </div>
      </section>

      {/* Разделители и подсказки */}
      <section className="space-y-4">
        <H2>Разделители и подсказки</H2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div>Элемент 1</div>
            <Separator orientation="vertical" className="h-6 bg-green-500" />
            <div>Элемент 2</div>
          </div>

          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Наведите на меня</Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Подсказка</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </section>

      {/* Скелетон */}
      <section className="space-y-4">
        <H2>Скелетон загрузки</H2>
        <div className="space-y-4">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[150px]" />
        </div>
      </section>
    </div>
  )
}

export default UIKitPage
