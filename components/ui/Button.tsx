import { cn } from './cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-white text-black hover:bg-white/90 shadow-[0_12px_30px_rgba(0,0,0,0.25)]',
  secondary:
    'bg-white/10 text-white hover:bg-white/15 border border-white/10 backdrop-blur',
  ghost: 'bg-transparent text-white/80 hover:text-white hover:bg-white/10',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm rounded-lg',
  md: 'h-11 px-4 text-sm rounded-xl',
  lg: 'h-12 px-5 text-base rounded-xl',
}

export function Button({
  className,
  variant = 'secondary',
  size = 'md',
  asChild,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  asChild?: false
}) {
  // (no Slot dependency; keep it simple)
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  )
}

