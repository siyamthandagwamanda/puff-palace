import { render, screen } from '@testing-library/react'
import App from './App'

test('renders the placeholder heading', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: /puff palace/i })).toBeInTheDocument()
})