"use client"

import React, { useEffect, useState } from 'react'
import useCart from '../hooks/useCart'
import productToCartItem from '../lib/adapters/cartAdapter'
import useCartStore from '../store/cartStore'

export default function TestCartClient() {
  const [result, setResult] = useState<string | null>(null)
  const { addItem } = useCart()

  useEffect(() => {
    async function run() {
      try {
        // clear existing cart
        try { useCartStore.getState().clear() } catch (e) {}

        // confirm initial count is 0
        const initial = useCartStore.getState().getItemCount()

        // create a minimal product shape for the smoke test
        const product = {
          id: 'smoke-001',
          name: 'Smoke Test Item',
          price: { regular: 19.99, sale: null, currency: 'USD' },
          colors: [{ name: 'Default', images: ['https://picsum.photos/200'] }],
          sizes: ['One Size'],
        }

        const item = productToCartItem(product, { qty: 2 })
        addItem(item)

        // give the store a tick to update
        await new Promise((r) => setTimeout(r, 50))

        const after = useCartStore.getState().getItemCount()

        // check persistence key
        const persistedRaw = (() => {
          try { return window.localStorage.getItem('aura_cart_v1') } catch (e) { return null }
        })()

        const persistedOk = persistedRaw && persistedRaw.includes('smoke-001')

        if (initial === 0 && after === 2 && persistedOk) {
          setResult('PASS: add → header count → persistence OK')
        } else {
          setResult(`FAIL: initial=${initial} after=${after} persisted=${!!persistedOk}`)
        }
      } catch (e: any) {
        setResult('ERROR: ' + (e?.message ?? String(e)))
        // eslint-disable-next-line no-console
        console.error(e)
      }
    }
    run()
  }, [addItem])

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-md w-full bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Cart smoke test</h2>
        <p className="mb-4">This test runs client-side when the page loads. Open the browser console for details.</p>
        <div className="p-3 bg-gray-50 rounded">
          {result ? <div className="font-mono">{result}</div> : <div>Running…</div>}
        </div>
      </div>
    </div>
  )
}
