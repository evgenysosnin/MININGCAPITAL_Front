import { cn } from '@/shared/lib/utils'
import { ComponentProps } from 'react'

type TypographyProps = {
  className?: string
} & (
  | ComponentProps<'h1'>
  | ComponentProps<'h2'>
  | ComponentProps<'h3'>
  | ComponentProps<'h4'>
  | ComponentProps<'h5'>
  | ComponentProps<'p'>
)

export function H1({ children, className, ...props }: TypographyProps) {
  return (
    <h1
      className={cn('scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl', className)}
      {...props}
    >
      {children}
    </h1>
  )
}

export function H2({ children, className, ...props }: TypographyProps) {
  return (
    <h2
      className={cn(
        'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight transition-colors',
        className,
      )}
      {...props}
    >
      {children}
    </h2>
  )
}

export function H3({ children, className, ...props }: TypographyProps) {
  return (
    <h3
      className={cn('scroll-m-20 text-2xl font-semibold tracking-tight', className)}
      {...props}
    >
      {children}
    </h3>
  )
}

export function H4({ children, className, ...props }: TypographyProps) {
  return (
    <h4 className={cn('scroll-m-20 text-xl font-semibold tracking-tight', className)} {...props}>
      {children}
    </h4>
  )
}

export function H5({ children, className, ...props }: TypographyProps) {
  return (
    <h5 className={cn('scroll-m-20 text-lg font-semibold tracking-tight', className)} {...props}>
      {children}
    </h5>
  )
}

export function Text({ children, className, ...props }: TypographyProps) {
  return (
    <span className={cn(className)} {...props}>
      {children}
    </span>
  )
}
