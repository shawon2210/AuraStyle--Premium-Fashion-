interface DealBadgeProps {
  type: 'flash' | 'new' | 'eco' | 'bestseller' | 'sale'
  discount?: number
  className?: string
}

export default function DealBadge({ type, discount, className = '' }: DealBadgeProps) {
  const getBadgeConfig = () => {
    switch (type) {
      case 'flash':
        return {
          text: discount ? `${discount}% OFF` : 'FLASH',
          bgColor: 'bg-error',
          textColor: 'text-white'
        }
      case 'new':
        return {
          text: 'NEW',
          bgColor: 'bg-success',
          textColor: 'text-white'
        }
      case 'eco':
        return {
          text: 'ECO',
          bgColor: 'bg-green-600',
          textColor: 'text-white'
        }
      case 'bestseller':
        return {
          text: 'BESTSELLER',
          bgColor: 'bg-accent',
          textColor: 'text-primary'
        }
      case 'sale':
        return {
          text: discount ? `${discount}% OFF` : 'SALE',
          bgColor: 'bg-error',
          textColor: 'text-white'
        }
      default:
        return {
          text: 'DEAL',
          bgColor: 'bg-primary',
          textColor: 'text-white'
        }
    }
  }

  const { text, bgColor, textColor } = getBadgeConfig()

  return (
    <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${bgColor} ${textColor} ${className}`}>
      {text}
    </span>
  )
}