import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BookItem } from './BookItem'
import React from 'react'

describe('BookItem', () => {
  it('toggles description visibility when button is clicked', async () => {
    const onToggle = vi.fn()
    render(
      <BookItem
        title="Test Book"
        description="Test description."
        isDescriptionVisible={false}
        onToggleDescription={onToggle} id={''}      
      />
    )
    const button = screen.getByRole('button', { name: /show description/i })
    await userEvent.click(button)
    expect(onToggle).toHaveBeenCalledTimes(1)
  })
})