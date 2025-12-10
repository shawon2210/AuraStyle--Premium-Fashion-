import { ButtonHTMLAttributes, ReactNode, forwardRef } from 'react'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'success' | 'gradient'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  children: ReactNode
  fullWidth?: boolean
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  rounded?: 'default' | 'full' | 'none'
  animate?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  rounded = 'default',
  animate = true,
  className = '',
  disabled,
  ...props
}, ref) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2 
    font-semibold 
    transition-all duration-300 ease-out
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
    select-none
    ${animate && !disabled ? 'active:scale-[0.98] hover:-translate-y-0.5' : ''}
  `
  
  const variants = {
    primary: `
      bg-gradient-to-r from-purple-600 to-purple-700 
      text-white 
      shadow-button
      hover:from-purple-700 hover:to-purple-800 
      hover:shadow-button-hover
      focus-visible:ring-purple-500
    `,
    secondary: `
      bg-gray-100 dark:bg-gray-800 
      text-gray-900 dark:text-white 
      border border-gray-200 dark:border-gray-700
      hover:bg-gray-200 dark:hover:bg-gray-700
      hover:border-gray-300 dark:hover:border-gray-600
      focus-visible:ring-gray-500
    `,
    ghost: `
      bg-transparent
      text-gray-700 dark:text-gray-300 
      hover:bg-gray-100 dark:hover:bg-gray-800
      hover:text-gray-900 dark:hover:text-white
      focus-visible:ring-gray-500
    `,
    outline: `
      bg-transparent
      border-2 border-purple-600 dark:border-purple-500
      text-purple-600 dark:text-purple-400
      hover:bg-purple-50 dark:hover:bg-purple-900/30
      hover:border-purple-700 dark:hover:border-purple-400
      focus-visible:ring-purple-500
    `,
    danger: `
      bg-gradient-to-r from-red-500 to-red-600
      text-white
      shadow-md
      hover:from-red-600 hover:to-red-700
      hover:shadow-lg
      focus-visible:ring-red-500
    `,
    success: `
      bg-gradient-to-r from-green-500 to-green-600
      text-white
      shadow-md
      hover:from-green-600 hover:to-green-700
      hover:shadow-lg
      focus-visible:ring-green-500
    `,
    gradient: `
      bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600
      bg-[size:200%_auto]
      animate-gradient
      text-white
      shadow-lg
      hover:shadow-xl
      focus-visible:ring-purple-500
    `,
  }
  
  const sizes = {
    xs: 'min-h-[32px] px-3 text-xs',
    sm: 'min-h-[36px] px-4 text-sm',
    md: 'min-h-[44px] px-6 text-base',
    lg: 'min-h-[52px] px-8 text-lg',
    xl: 'min-h-[60px] px-10 text-xl',
  }

  const roundedStyles = {
    default: 'rounded-xl',
    full: 'rounded-full',
    none: 'rounded-none',
  }
  
  const widthClass = fullWidth ? 'w-full' : ''
  const isDisabled = disabled || loading
  
  return (
    <button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${roundedStyles[rounded]} ${widthClass} ${className}`}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  )
})

Button.displayName = 'Button'

export default Button

// Icon Button variant
interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  'aria-label': string
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({
  icon,
  variant = 'ghost',
  size = 'md',
  className = '',
  ...props
}, ref) => {
  const baseStyles = `
    inline-flex items-center justify-center 
    transition-all duration-300 ease-out
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    rounded-xl
    active:scale-95
  `

  const variants = {
    primary: 'bg-purple-600 text-white hover:bg-purple-700 focus-visible:ring-purple-500',
    secondary: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus-visible:ring-gray-500',
    ghost: 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white focus-visible:ring-gray-500',
    outline: 'border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-purple-500 hover:text-purple-600 focus-visible:ring-purple-500',
  }

  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }

  return (
    <button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon}
    </button>
  )
})

IconButton.displayName = 'IconButton'