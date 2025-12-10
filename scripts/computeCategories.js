#!/usr/bin/env node
const fs = require('fs')
const path = require('path')

const demoPath = path.resolve(__dirname, '../demo_products.json')
const outDir = path.resolve(__dirname, '../data')
const outPath = path.join(outDir, 'categories.json')

function parseDate(d) {
  if (!d) return null
  const t = Date.parse(d)
  return isNaN(t) ? null : new Date(t)
}

function compute() {
  if (!fs.existsSync(demoPath)) {
    console.error('demo_products.json not found')
    process.exit(1)
  }

  const products = JSON.parse(fs.readFileSync(demoPath, 'utf8'))

  // Build a map: topCategory -> subcategory -> products
  const tree = {}

  products.forEach((p) => {
    const top = p.category || 'Uncategorized'
    const sub = p.subcategory || 'All'

    if (!tree[top]) tree[top] = {}
    if (!tree[top][sub]) tree[top][sub] = []
    tree[top][sub].push(p)
  })

  const now = new Date()
  const cutoff = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000)

  const categories = Object.keys(tree).map((top) => {
    const subObjs = Object.keys(tree[top]).map((sub) => {
      const items = tree[top][sub]
      const saleCount = items.reduce((s, it) => {
        const priceField = it.price ?? null
        let sale = null
        if (typeof priceField === 'number') {
          sale = null
        } else if (priceField && typeof priceField === 'object') {
          sale = priceField.sale ?? null
        } else {
          sale = it.sale_price ?? null
        }
        return s + (sale ? 1 : 0)
      }, 0)

      // find newest item date if present on any product
      const newestDate = items.reduce((acc, it) => {
        const d = parseDate(it.added_at || it.created_at || it.date)
        if (!d) return acc
        return (!acc || d > acc) ? d : acc
      }, null)

      const isNew = newestDate ? newestDate >= cutoff : false

      const id = `${top.toLowerCase().replace(/\s+/g, '-')}-${sub.toLowerCase().replace(/\s+/g, '-')}`
      const path = `/${top.toLowerCase()}/${sub.toLowerCase()}`.replace(/\s+/g, '-')

      return {
        id,
        name: sub,
        path,
        parent: top,
        saleCount,
        itemCount: items.length,
        isNew,
        featuredProducts: items.slice(0, 3).map((i) => i.id),
        image: items[0]?.image ?? null,
      }
    })

    return {
      id: top.toLowerCase().replace(/\s+/g, '-'),
      name: top,
      path: `/${top.toLowerCase()}`,
      children: subObjs,
    }
  })

  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir)
  fs.writeFileSync(outPath, JSON.stringify(categories, null, 2), 'utf8')
  console.log('Wrote', outPath)
}

compute()
