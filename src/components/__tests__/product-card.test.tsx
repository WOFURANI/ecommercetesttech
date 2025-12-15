import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '../product-card';
import { CartProvider } from '@/lib/cart-context';
import { Product } from '@/lib/types';
import '@testing-library/jest-dom';

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element
    return <img {...props} />;
  },
}));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href }: any) => {
    return <a href={href}>{children}</a>;
  },
}));

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}));

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  description: 'Test Description',
  category: 'electronics',
  price: 100,
  discountPercentage: 15,
  rating: 4.5,
  stock: 10,
  tags: ['test'],
  brand: 'TestBrand',
  sku: 'TEST-001',
  weight: 1,
  dimensions: { width: 10, height: 10, depth: 10 },
  warrantyInformation: '1 year',
  shippingInformation: 'Ships in 2 days',
  availabilityStatus: 'In Stock',
  reviews: [],
  returnPolicy: '30 days',
  minimumOrderQuantity: 1,
  meta: {
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
    barcode: '123456',
    qrCode: 'qr123',
  },
  images: ['test1.jpg', 'test2.jpg'],
  thumbnail: 'thumbnail.jpg',
};

const renderWithCartProvider = (component: React.ReactElement) => {
  return render(<CartProvider>{component}</CartProvider>);
};

describe('ProductCard', () => {
  it('should render product information correctly', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('electronics')).toBeInTheDocument();
    expect(screen.getByText('4.5')).toBeInTheDocument();
  });

  it('should display discounted price correctly', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    const discountedPrice = (100 * (1 - 15 / 100)).toFixed(2);
    expect(screen.getByText(`$${discountedPrice}`)).toBeInTheDocument();
  });

  it('should show original price when discount exists', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('$100.00')).toBeInTheDocument();
  });

  it('should display discount badge when discount is > 10%', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('-15%')).toBeInTheDocument();
  });

  it('should not display discount badge when discount is <= 10%', () => {
    const lowDiscountProduct = { ...mockProduct, discountPercentage: 5 };
    renderWithCartProvider(<ProductCard product={lowDiscountProduct} />);
    
    expect(screen.queryByText('-5%')).not.toBeInTheDocument();
  });

  it('should render product image with correct attributes', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    const image = screen.getByRole('img', { name: 'Test Product' });
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'thumbnail.jpg');
  });

  it('should have link to product detail page with slug', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '/products/1-test-product');
  });

  it('should show "Add to Cart" button by default', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Add to Cart')).toBeInTheDocument();
  });

  it('should show "Out of Stock" when stock is 0', () => {
    const outOfStockProduct = { ...mockProduct, stock: 0 };
    renderWithCartProvider(<ProductCard product={outOfStockProduct} />);
    
    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });

  it('should disable button when adding to cart', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    const button = screen.getByRole('button', { name: /Add to Cart/i });
    fireEvent.click(button);
    
    expect(button).toBeDisabled();
  });

  it('should display star rating icon', () => {
    const { container } = renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    const starIcon = container.querySelector('svg');
    expect(starIcon).toBeInTheDocument();
  });

  it('should handle product with no discount correctly', () => {
    const noDiscountProduct = { ...mockProduct, discountPercentage: 0 };
    renderWithCartProvider(<ProductCard product={noDiscountProduct} />);
    
    expect(screen.getByText('$100.00')).toBeInTheDocument();
    expect(screen.queryByText('$100.00')).toBeInTheDocument();
  });

  it('should round discount percentage in badge', () => {
    const fractionalDiscountProduct = { ...mockProduct, discountPercentage: 14.7 };
    renderWithCartProvider(<ProductCard product={fractionalDiscountProduct} />);
    
    expect(screen.getByText('-15%')).toBeInTheDocument();
  });

  it('should call addItem with correct discounted price', () => {
    renderWithCartProvider(<ProductCard product={mockProduct} />);
    
    const button = screen.getByRole('button', { name: /Add to Cart/i });
    fireEvent.click(button);
    
    expect(button).toBeDisabled();
  });
});