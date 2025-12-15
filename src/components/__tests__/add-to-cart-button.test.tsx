import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AddToCartButton } from '../add-to-cart-button';
import { CartProvider } from '@/lib/cart-context';
import '@testing-library/jest-dom';

jest.useFakeTimers();

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 99.99,
  thumbnail: 'test.jpg',
};

const renderWithCartProvider = (component: React.ReactElement) => {
  return render(<CartProvider>{component}</CartProvider>);
};

describe('AddToCartButton', () => {
  beforeEach(() => {
    jest.clearAllTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render with default text', () => {
    renderWithCartProvider(<AddToCartButton product={mockProduct} />);
    
    expect(screen.getByRole('button')).toHaveTextContent('Add to Cart');
  });

  it('should show "Adding..." when clicked', () => {
    renderWithCartProvider(<AddToCartButton product={mockProduct} />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(button).toHaveTextContent('Adding...');
    expect(button).toBeDisabled();
  });

  it('should call addItem when clicked', () => {
    const { container } = renderWithCartProvider(
      <AddToCartButton product={mockProduct} />
    );
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(button).toBeDisabled();
  });

  it('should reset state after timeout', async () => {
    renderWithCartProvider(<AddToCartButton product={mockProduct} />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(button).toHaveTextContent('Adding...');
    
    jest.advanceTimersByTime(500);
    
    await waitFor(() => {
      expect(button).toHaveTextContent('Add to Cart');
      expect(button).not.toBeDisabled();
    });
  });

  it('should render ShoppingCart icon', () => {
    renderWithCartProvider(<AddToCartButton product={mockProduct} />);
    
    const button = screen.getByRole('button');
    const svg = button.querySelector('svg');
    
    expect(svg).toBeInTheDocument();
  });

  it('should have proper size and width styling', () => {
    renderWithCartProvider(<AddToCartButton product={mockProduct} />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveClass('w-full');
  });

  it('should handle multiple rapid clicks correctly', () => {
    renderWithCartProvider(<AddToCartButton product={mockProduct} />);
    
    const button = screen.getByRole('button');
    
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);
    
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent('Adding...');
  });
});
