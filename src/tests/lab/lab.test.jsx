import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { formatPrice } from './formatPrice';
import server from '../../mocks/handlers';
import { render, screen } from '@testing-library/react';
import HeroesFromAPI from './Heroes';

describe('formatPrice utility function', () => {
  it('returns formatted number with default currency and 2 decimals', () => {
    expect(formatPrice(1234.5)).toBe('$1,234.50');
  });

  it('returns formatted number with custom currency symbol and 3 decimals', () => {
    expect(formatPrice(1234.5, 'EGP', 3)).toBe('EGP1,234.500');
  });

  it('returns empty string for invalid input', () => {
    expect(formatPrice('55', '', '55')).toBe('');
  });
});

describe('HeroesFromAPI component', () => {
  beforeAll(() => {
    server.listen();
  });

  afterAll(() => {
    server.close();
  });

  it('renders "No heroes available" when API returns an empty list', async () => {
    render(<HeroesFromAPI />);
    expect(screen.getByText(/No heroes available/i)).toBeInTheDocument();
  });

  it('renders heroes fetched from API', async () => {
    render(<HeroesFromAPI />);
    const listItems = await screen.findAllByRole('listitem');

    expect(listItems).toHaveLength(2);
    expect(listItems[0]).toHaveTextContent(/test1/i);
    expect(listItems[1]).toHaveTextContent(/test2/i);
  });
});
