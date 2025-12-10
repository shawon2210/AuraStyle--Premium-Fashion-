const fs = require('fs')
const path = require('path')

const file = path.resolve(__dirname, '../demo_products.json')
let raw
try {
  raw = fs.readFileSync(file, 'utf8')
} catch (e) {
  console.error('Could not read demo_products.json:', e.message)
  process.exit(2)
}

let data
try {
  data = JSON.parse(raw)
} catch (e) {
  console.error('demo_products.json is not valid JSON:', e.message)
  process.exit(2)
}

const errors = []

function err(i, msg) {
  errors.push(`Item ${i}: ${msg}`)
}

if (!Array.isArray(data)) {
  console.error('Expected JSON array of products')
  process.exit(2)
}

data.forEach((p, idx) => {
  const i = `${p && p.id ? p.id : `#${idx}`}`
  // id
  if (!p.id || typeof p.id !== 'string') err(i, 'missing or invalid id (string)')
  if (!p.name || typeof p.name !== 'string') err(i, 'missing or invalid name (string)')
  // price: object with regular number (sale nullable)
  if (!p.price || typeof p.price !== 'object') {
    err(i, 'missing price object')
  } else {
    if (typeof p.price.regular !== 'number') err(i, 'price.regular must be a number')
    if (!("sale" in p.price)) {
      // ok - sale optional
    } else {
      if (p.price.sale !== null && typeof p.price.sale !== 'number') err(i, 'price.sale must be number or null')
    }
  }
  // colors
  if (!Array.isArray(p.colors) || p.colors.length === 0) err(i, 'colors must be a non-empty array')
  else {
    p.colors.forEach((c, ci) => {
      if (!c || typeof c !== 'object') err(i, `color[${ci}] invalid`) 
      else {
        if (!c.name || typeof c.name !== 'string') err(i, `color[${ci}].name missing or not string`)
        if (!c.images || !Array.isArray(c.images) || c.images.length === 0) err(i, `color[${ci}].images must be non-empty array`)
      }
    })
  }
  // sizes & stock
  if (!Array.isArray(p.sizes) || p.sizes.length === 0) err(i, 'sizes must be a non-empty array')
  if (!p.stock || typeof p.stock !== 'object') err(i, 'stock missing or invalid (object)')
  else if (Array.isArray(p.sizes)) {
    p.sizes.forEach(s => {
      if (!(s in p.stock)) err(i, `stock is missing entry for size ${s}`)
    })
  }
  // rating, reviewCount
  if (typeof p.rating !== 'number') err(i, 'rating must be a number')
  if (typeof p.reviewCount !== 'number') err(i, 'reviewCount must be a number')
})

if (errors.length === 0) {
  console.log('OK: demo_products.json schema validated for', data.length, 'products')
  process.exit(0)
} else {
  console.error('FOUND', errors.length, 'schema issues:')
  errors.slice(0, 200).forEach(e => console.error('-', e))
  process.exit(1)
}
