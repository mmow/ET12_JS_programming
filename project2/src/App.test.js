import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;

beforeEach(() => {
  window.localStorage.clear();
  window.history.pushState({}, '', '/');
});

afterEach(() => {
  global.fetch = originalFetch;
});

test('renders the beauty storefront', () => {
  render(<App />);
  expect(screen.getByText(/beauty, naturally/i)).toBeInTheDocument();

  const cartButton = screen.getByRole('button', { name: 'Shopping cart, 0 items' });
  expect(cartButton.querySelector('svg')).toBeInTheDocument();
  expect(cartButton).not.toHaveTextContent(/\bBag\b/);
});

test('opens the selected product details and adds that product to the bag', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Add Soft Focus to bag' }));

  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent('Soft Focus');
  expect(dialog).toHaveTextContent('Mineral glow serum');
  expect(dialog).toHaveTextContent('$38');
  expect(screen.getByRole('button', { name: 'Shopping cart, 0 items' })).toHaveTextContent('0');

  fireEvent.click(screen.getByRole('button', { name: 'Add to bag' }));

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Shopping cart, 1 item' })).toHaveTextContent('1');
});

test('searches products and opens the selected result', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
  fireEvent.change(screen.getByRole('searchbox', { name: 'Search products' }), {
    target: { value: 'Soft Focus' },
  });
  fireEvent.click(within(screen.getByRole('list')).getByRole('button', { name: /Soft Focus/ }));

  expect(screen.getByRole('dialog')).toHaveTextContent('Soft Focus');
});

test('adds every product to the bag', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Add all to bag' }));

  expect(screen.getByRole('button', { name: 'Shopping cart, 6 items' })).toHaveTextContent('6');

  fireEvent.click(screen.getByRole('button', { name: 'Shopping cart, 6 items' }));
  expect(screen.getByText(/Items in cart:/)).toHaveTextContent('6');
  expect(screen.getAllByRole('button', { name: /^Remove$/ })).toHaveLength(6);
});

test('starts secure checkout and updates cart quantities', async () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Add Velvet Lip to bag' }));
  fireEvent.click(screen.getByRole('button', { name: 'Shopping cart, 1 item' }));

  expect(window.location.pathname).toBe('/cart');
  expect(screen.getByRole('heading', { name: 'Your Shopping Cart' })).toBeInTheDocument();
  expect(screen.getByText(/Items in cart:/)).toHaveTextContent('1');
  expect(screen.getAllByText('$28.00').length).toBeGreaterThan(0);
  expect(screen.getByText('Subtotal').nextSibling).toHaveTextContent('$28.00');
  expect(screen.getByText('New York sales tax (8.16%)').nextSibling).toHaveTextContent('$2.28');
  expect(screen.getByText('Total price').nextSibling).toHaveTextContent('$30.28');

  fireEvent.click(screen.getByRole('button', { name: /checkout/i }));
  expect(screen.getByRole('dialog')).toHaveAttribute('aria-labelledby', 'checkout-modal-title');
  expect(screen.getByRole('heading', { name: 'Fill in your data, please' })).toBeInTheDocument();
  expect(within(screen.getByRole('dialog')).getByText('$30.28')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Ada Lovelace' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
  fireEvent.change(screen.getByLabelText('Street address'), { target: { value: '1 Main Street' } });
  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'New York' } });
  fireEvent.change(screen.getByLabelText('ZIP code'), { target: { value: '10001' } });
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    json: async () => ({ error: 'Stripe checkout is not configured on the server.' }),
  });
  fireEvent.submit(screen.getByRole('form', { name: 'Checkout details' }));
  expect(await screen.findByRole('status')).toHaveTextContent('Stripe checkout is not configured');
  expect(global.fetch).toHaveBeenCalledWith('/api/create-checkout-session', expect.objectContaining({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  }));
  expect(screen.queryByLabelText(/card number/i)).not.toBeInTheDocument();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Increase Velvet Lip quantity' }));
  expect(screen.getByText(/Items in cart:/)).toHaveTextContent('2');
  expect(screen.getByText('Total: $56.00')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
  expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /checkout/i })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Shopping cart, 0 items' })).toHaveTextContent('0');
});

test('opens a journal story from its read story control', () => {
  render(<App />);

  fireEvent.click(within(screen.getByRole('banner')).getByRole('button', { name: 'Journal' }));
  fireEvent.click(screen.getAllByText('Read story', { selector: 'summary' })[0]);

  expect(screen.getByText(/keep your morning ritual simple/i)).toBeVisible();
});

test('reveals details when an Our Story value is clicked', () => {
  render(<App />);

  fireEvent.click(within(screen.getByRole('banner')).getByRole('button', { name: 'Our Story' }));
  fireEvent.click(screen.getByText('Clean formulas', { selector: 'summary' }));

  expect(screen.getByText(/thoughtfully selected ingredients/i)).toBeVisible();
});

test('footer navigation opens the Our Story page', () => {
  render(<App />);

  const footer = screen.getByRole('contentinfo');
  expect(within(footer).getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
  expect(within(footer).getByText('Visit us')).toBeInTheDocument();
  expect(within(footer).getByText('Call us')).toBeInTheDocument();
  expect(within(footer).getByText('Email us')).toBeInTheDocument();
  expect(within(footer).getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', 'https://www.facebook.com');
  expect(within(footer).getByRole('link', { name: 'Twitter' })).toHaveAttribute('href', 'https://twitter.com');
  expect(within(footer).getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com');
  const mapLink = within(footer).getByRole('link', { name: 'View MIRA Studio address on Google Maps' });
  expect(mapLink).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=100+Example+Plaza%2C+New+York%2C+NY+10001');
  expect(mapLink).toHaveTextContent('MIRA Studio, 100 Example Plaza, New York, NY 10001');
  expect(within(footer).getByRole('link', { name: '+1 (202) 555-0147' })).toHaveAttribute('href', 'tel:+12025550147');
  expect(within(footer).getByRole('link', { name: 'hello@mira-beauty.example' })).toHaveAttribute('href', 'mailto:hello@mira-beauty.example');
  fireEvent.click(within(footer).getByRole('button', { name: 'Our Story' }));

  expect(screen.getByRole('heading', { name: 'Beauty with intention.' })).toBeInTheDocument();
});

test('footer Create Account link opens the signup page', () => {
  render(<App />);

  const footer = screen.getByRole('contentinfo');
  fireEvent.click(within(footer).getByRole('button', { name: 'Create Account' }));

  expect(window.location.pathname).toBe('/create-account');
  expect(screen.getByRole('heading', { name: 'Create your account' })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Ada Lovelace' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'example-password' } });
  fireEvent.submit(screen.getByRole('form', { name: 'Create account' }));

  expect(screen.getByRole('status')).toHaveTextContent('Account registration is not configured');
});
