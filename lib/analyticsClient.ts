// Lightweight analytics router — supports GA4, PostHog, Segment, GTM
type EventPayload = Record<string, any>

const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || 'ga4'
const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || ''
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_API_KEY || ''
const SEGMENT_KEY = process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY || ''

function sendToGA4(eventName: string, payload: EventPayload = {}) {
  try {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', eventName, payload)
    }
  } catch (e) {
    // ignore
  }
}

function sendToPostHog(eventName: string, payload: EventPayload = {}) {
  try {
    if (typeof window !== 'undefined' && (window as any).posthog) {
      ;(window as any).posthog.capture(eventName, payload)
    }
  } catch (e) {}
}

function sendToSegment(eventName: string, payload: EventPayload = {}) {
  try {
    if (typeof window !== 'undefined' && (window as any).analytics) {
      ;(window as any).analytics.track(eventName, payload)
    }
  } catch (e) {}
}

function sendToGTM(eventName: string, payload: EventPayload = {}) {
  try {
    if (typeof window !== 'undefined' && (window as any).dataLayer) {
      ;(window as any).dataLayer.push({ event: eventName, ...payload })
    }
  } catch (e) {}
}

export function trackEvent(name: string, payload: EventPayload = {}) {
  // lightweight routing by provider
  try {
    if (provider === 'ga4' && GA4_ID) {
      sendToGA4(name, payload)
      return
    }
    if (provider === 'posthog' && POSTHOG_KEY) {
      sendToPostHog(name, payload)
      return
    }
    if (provider === 'segment' && SEGMENT_KEY) {
      sendToSegment(name, payload)
      return
    }
    if (provider === 'gtm') {
      sendToGTM(name, payload)
      return
    }

    // fallback: console log for development
    if (typeof window !== 'undefined') {
      // eslint-disable-next-line no-console
      console.info('[analytics:fallback]', name, payload)
    }
  } catch (e) {
    // swallow errors
  }
}

export default trackEvent

/**
 * GA4 ecommerce helpers
 */
const CURRENCY = process.env.NEXT_PUBLIC_CURRENCY || 'USD'

function buildGa4ItemFromProductOrCart(item: any) {
  // Accept either a product or a cart item
  const id = item?.id ?? item?.productId ?? null
  const item_id = id ? String(id) : undefined
  const item_name = item?.name ?? item?.title ?? undefined
  const price = item?.sale_price ?? item?.price ?? item?.unit_price ?? 0
  const quantity = item?.qty ?? item?.quantity ?? 1
  const item_variant = item?.sku ?? (item?.color ? `${item.color}` : undefined)
  const item_brand = item?.brand ?? undefined
  const item_category = item?.category ?? (item?.categoryPath ? item.categoryPath.join('/') : undefined)
  const item_list_name = item?.listName ?? undefined
  const item_image = item?.image ?? (item?.colors && item.colors[0] && item.colors[0].images && item.colors[0].images[0]) ?? undefined

  const ga4Item: Record<string, any> = {
    item_id,
    item_name,
    price: Number(price),
    quantity: Number(quantity),
  }

  if (item_variant) ga4Item.item_variant = item_variant
  if (item_brand) ga4Item.item_brand = item_brand
  if (item_category) ga4_item_category_safe(ga4Item, item_category)
  if (item_list_name) ga4Item.item_list_name = item_list_name
  if (item_image) ga4Item.item_image = item_image

  return ga4Item
}

function ga4_item_category_safe(obj: Record<string, any>, cat: string) {
  // GA4 uses item_category, item_category2... we populate item_category
  obj.item_category = cat
}

export function trackAddToCart(cartItem: any) {
  const payload = {
    currency: CURRENCY,
    value: (cartItem.qty ?? 1) * (cartItem.sale_price ?? cartItem.price ?? 0),
    items: [buildGa4ItemFromProductOrCart(cartItem)],
  }

  try {
    if (provider === 'ga4' && GA4_ID) {
      sendToGA4('add_to_cart', payload)
      return
    }
  } catch (e) {
    // ignore
  }

  // fallback generic event
  trackEvent('add_to_cart', payload)
}

export function trackViewItem(product: any) {
  const price = product?.price?.sale ?? product?.price?.regular ?? product?.price ?? 0
  const payload = {
    currency: CURRENCY,
    value: Number(price),
    items: [buildGa4ItemFromProductOrCart(product)],
  }

  try {
    if (provider === 'ga4' && GA4_ID) {
      sendToGA4('view_item', payload)
      return
    }
  } catch (e) {}

  trackEvent('view_item', payload)
}
