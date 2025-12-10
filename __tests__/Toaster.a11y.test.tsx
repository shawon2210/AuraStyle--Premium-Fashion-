import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import Toaster from '@/components/Toasts/Toaster'
import useToastStore from '@/store/toastStore'

expect.extend(toHaveNoViolations)

describe('Toaster accessibility', () => {
  it('renders toast and has no detectable a11y violations', async () => {
    // add a toast to the store
    const id = useToastStore.getState().addToast({ title: 'Test', message: 'Hello', type: 'info', duration: 10000 })

    const { container } = render(<Toaster />)
    expect(screen.getByText('Test')).toBeInTheDocument()

    const results = await axe(container)
    expect(results).toHaveNoViolations()

    // clean up
    useToastStore.getState().removeToast(id)
  })
})
