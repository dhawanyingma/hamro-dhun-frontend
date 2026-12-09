import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('song search', () => {
  it('shows matching songs when searching by title', () => {
    render(<App />)

    const searchField = screen.getByRole('searchbox', {
      name: /search songs or artists/i,
    })

    fireEvent.change(searchField, { target: { value: 'Kehi' } })

    expect(
      screen.getByRole('heading', { name: 'Kehi Mitho' }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', { name: 'Halkhabar' }),
    ).not.toBeInTheDocument()
  })

  it('shows matching songs when searching by artist name', () => {
    render(<App />)

    const searchField = screen.getByRole('searchbox', {
      name: /search songs or artists/i,
    })
    fireEvent.change(searchField, { target: { value: 'Vten' } })

    expect(
      screen.getByRole('heading', { name: 'Halkhabar' }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', { name: 'Kehi Mitho' }),
    ).not.toBeInTheDocument()

  })
  it('shows a song’s details when View Details is clicked', () => {
    render(<App />)

    const viewDetailsButtons = screen.getAllByRole('button', {
      name: /view details/i,
    })

    fireEvent.click(viewDetailsButtons[0])

    expect(
      screen.getByRole('heading', { name: 'Kehi Mitho' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Narayan Gopal')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Lyrics' }),
    ).toBeInTheDocument()
    expect(screen.getByText('C G Am F')).toBeInTheDocument()
  })

  it('shows no matching songs found', () => {
    render(<App />)

    const searchField = screen.getByRole('searchbox', {
      name: /search songs or artists/i,
    })
    fireEvent.change(searchField, { target: { value: 'Dhawa' } })

    expect(
      screen.getByText('No matching songs found.'),
    ).toBeInTheDocument()
  })

  it('shows list of songs when Songs button clicked', () => {
    render(<App />)
    const viewDetailsButtons = screen.getAllByRole('button', {
      name: /view details/i,
    })

    fireEvent.click(viewDetailsButtons[0])
    fireEvent.click(screen.getByRole('button', { name: 'Songs' }))

    expect(
      screen.getByRole('searchbox', {
        name: /search songs or artists/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { name: 'Kehi Mitho' }),
    ).toBeInTheDocument()
  })
})