import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the beauty storefront', () => {
  render(<App />);
  expect(screen.getByText(/beauty, naturally/i)).toBeInTheDocument();
});

test('opens the selected product details and adds that product to the bag', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'View details for Soft Focus' }));

  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent('Soft Focus');
  expect(dialog).toHaveTextContent('Mineral glow serum');
  expect(dialog).toHaveTextContent('$38');

  fireEvent.click(screen.getByRole('button', { name: 'Add to bag' }));

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Shopping bag' })).toHaveTextContent('1');
});

test('updates cart quantities and removes products', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Add Velvet Lip to bag' }));
  expect(screen.getByText(/Items in cart:/)).toHaveTextContent('1');
  expect(screen.getAllByText('$28.00').length).toBeGreaterThan(0);
  expect(screen.getByText('Subtotal').nextSibling).toHaveTextContent('$28.00');
  expect(screen.getByText('New York sales tax (8.16%)').nextSibling).toHaveTextContent('$2.28');
  expect(screen.getByText('Total price').nextSibling).toHaveTextContent('$30.28');

  fireEvent.click(screen.getByRole('button', { name: 'Increase Velvet Lip quantity' }));
  expect(screen.getByText(/Items in cart:/)).toHaveTextContent('2');
  expect(screen.getByText('Total: $56.00')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
  expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Shopping bag' })).toHaveTextContent('0');
});
