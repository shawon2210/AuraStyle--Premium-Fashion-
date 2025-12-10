import type { Product } from '../../types'

type AdapterOpts = {
  color?: any
  size?: string
  qty?: number
}

export function productToCartItem(product: Product | any, opts: AdapterOpts = {}) {
  const color = opts.color ?? (product.colors && product.colors[0]) ?? undefined
  const size = opts.size ?? (product.sizes && product.sizes[0]) ?? undefined
  const qty = typeof opts.qty === 'number' ? opts.qty : 1

  const priceField = (product as any).price ?? null
  let price = 0
  let sale_price: number | null = null

  if (typeof priceField === 'number') {
    price = priceField
  } else if (priceField && typeof priceField === 'object') {
    sale_price = priceField.sale ?? null
    price = (sale_price ?? priceField.regular) ?? 0
  }

  const sku = `${product.id}:${(color && color.name) ?? 'default'}:${size ?? 'one'}`
  const image = (color && color.images && color.images[0]) ?? (product.colors && product.colors[0] && product.colors[0].images && product.colors[0].images[0]) ?? (product.image ?? '')

  return {
    id: product.id,
    sku,
    name: product.name,
    price,
    sale_price,
    qty,
    color: color?.name,
    size,
    image,
  }
}

export default productToCartItem
