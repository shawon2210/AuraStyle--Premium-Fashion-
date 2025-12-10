import { Product } from '@/types'

export const isFlashSale = (product: Product): boolean => {
  if (!product.price.sale || !product.saleEndsAt) return false
  const endTime = new Date(product.saleEndsAt)
  const now = new Date()
  const hoursUntilEnd = (endTime.getTime() - now.getTime()) / (1000 * 60 * 60)
  return hoursUntilEnd > 0 && hoursUntilEnd <= 48
}

export const isNewOnOffer = (product: Product): boolean => {
  if (!product.isNew || !product.price.sale) return false
  const createdDate = new Date(product.createdAt)
  const now = new Date()
  const daysOld = (now.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24)
  return daysOld <= 14
}

export const isSustainablePick = (product: Product): boolean => {
  const hasCerts = !!(
    product.sustainability &&
    Array.isArray(product.sustainability.certifications) &&
    product.sustainability.certifications.length > 0
  )

  const hasTags = !!(product.sustainabilityTags && product.sustainabilityTags.length > 0)

  return product.price.sale !== null && (hasCerts || hasTags)
}

export const isBestseller = (product: Product): boolean => {
  return product.price.sale !== null && (product.salesRank || 0) <= 20
}

export const getTimeRemaining = (endDate: string) => {
  const end = new Date(endDate).getTime()
  const now = new Date().getTime()
  const difference = end - now

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
    expired: false
  }
}

export const calculateDiscount = (regular: number, sale: number): number => {
  return Math.round(((regular - sale) / regular) * 100)
}

export const hasStock = (product: Product): boolean => {
  return Object.values(product.stock).some(stock => stock > 0)
}