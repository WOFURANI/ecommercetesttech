# Testing Guide

This document provides comprehensive guidance on testing practices, frameworks, and strategies for this Next.js e-commerce application.

## Table of Contents

- [Testing Stack](#testing-stack)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Testing Best Practices](#testing-best-practices)
- [Writing Tests](#writing-tests)
- [Coverage Requirements](#coverage-requirements)
- [Continuous Integration](#continuous-integration)

## Testing Stack

### Core Testing Libraries

- **Jest**: JavaScript testing framework providing test runner, assertion library, and mocking capabilities
- **React Testing Library**: Testing utility for React components focusing on user behavior
- **@testing-library/jest-dom**: Custom Jest matchers for DOM assertions
- **@testing-library/user-event**: Simulates user interactions with improved event handling

### Configuration Files

- `jest.config.js`: Main Jest configuration
- `jest.setup.js`: Global test setup and mocks
- `tsconfig.json`: TypeScript configuration for tests

## Running Tests

### Available Commands

```bash
# Run all tests
bun test

# Run tests in watch mode (interactive)
bun test:watch

# Run tests with coverage report
bun test:coverage
```

### Test Output

Tests will output:
- ✅ Passed tests with execution time
- ❌ Failed tests with detailed error messages
- 📊 Coverage reports (when using `test:coverage`)

## Project Structure

```
src/
├── lib/
│   ├── __tests__/
│   │   ├── api.test.ts           # API utility tests
│   │   ├── cart-context.test.tsx # Cart context tests
│   │   └── utils.test.ts         # Utility function tests
│   ├── api.ts
│   ├── cart-context.tsx
│   └── utils.ts
└── components/
    ├── __tests__/
    │   ├── product-card.test.tsx
    │   └── add-to-cart-button.test.tsx
    ├── product-card.tsx
    └── add-to-cart-button.tsx
```

## Testing Best Practices

### 1. **Test Naming Convention**

Use descriptive test names that explain the expected behavior:

```typescript
// ✅ Good
it('should add item to cart when button is clicked', () => {});

// ❌ Bad
it('test cart', () => {});
```

### 2. **Arrange-Act-Assert Pattern**

Structure tests using the AAA pattern:

```typescript
it('should calculate discounted price correctly', () => {
  // Arrange - Set up test data
  const product = { price: 100, discount: 20 };
  
  // Act - Execute the code
  const result = calculateDiscount(product);
  
  // Assert - Verify the outcome
  expect(result).toBe(80);
});
```

### 3. **Test Isolation**

Each test should be independent and not rely on other tests:

```typescript
beforeEach(() => {
  // Reset state before each test
  localStorage.clear();
  jest.clearAllMocks();
});
```

### 4. **Test User Behavior, Not Implementation**

Focus on what users see and do:

```typescript
// ✅ Good - Tests user behavior
it('should display "Adding..." when adding to cart', () => {
  render(<AddToCartButton product={mockProduct} />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText('Adding...')).toBeInTheDocument();
});

// ❌ Bad - Tests implementation details
it('should set isAdding state to true', () => {
  const { result } = renderHook(() => useState(false));
  // This tests implementation, not user behavior
});
```

### 5. **Mock External Dependencies**

Mock API calls, third-party libraries, and Next.js features:

```typescript
// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

// Mock API calls
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: async () => ({ data: 'mock' }),
  })
);
```

### 6. **Use Data-Testid Sparingly**

Prefer accessible queries (role, label, text):

```typescript
// ✅ Good - Uses accessible queries
screen.getByRole('button', { name: /add to cart/i });
screen.getByLabelText('Email address');

// ⚠️ Use only when necessary
screen.getByTestId('custom-component');
```

## Writing Tests

### Unit Tests

Test individual functions in isolation:

```typescript
describe('generateProductSlug', () => {
  it('should generate slug from product title and id', () => {
    const product = { id: 1, title: 'Test Product' };
    const slug = generateProductSlug(product);
    expect(slug).toBe('1-test-product');
  });
});
```

### Component Tests

Test component rendering and user interactions:

```typescript
describe('ProductCard', () => {
  it('should render product information', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Product Name')).toBeInTheDocument();
  });

  it('should add to cart when button clicked', () => {
    render(<ProductCard product={mockProduct} />);
    fireEvent.click(screen.getByRole('button'));
    // Assert cart state changed
  });
});
```

### Context/Hook Tests

Test React contexts and custom hooks:

```typescript
describe('useCart', () => {
  it('should add item to cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper: CartProvider });
    
    act(() => {
      result.current.addItem(mockItem);
    });
    
    expect(result.current.items).toHaveLength(1);
  });
});
```

### Integration Tests

Test multiple components working together:

```typescript
describe('Product Page Integration', () => {
  it('should add product to cart and update header count', () => {
    render(
      <CartProvider>
        <Header />
        <ProductPage product={mockProduct} />
      </CartProvider>
    );
    
    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }));
    expect(screen.getByText('1')).toBeInTheDocument(); // Cart count
  });
});
```

## Coverage Requirements

### Target Coverage Thresholds

The project enforces minimum coverage of **70%** for:
- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

### Viewing Coverage Reports

```bash
bun test:coverage
```

Coverage reports are generated in:
- Terminal output (summary)
- `coverage/lcov-report/index.html` (detailed HTML report)

### Files Excluded from Coverage

- Type definition files (`.d.ts`)
- Story files (`.stories.tsx`)
- Test files (`__tests__/`, `.test.ts`, `.spec.ts`)
- App directory files (`src/app/**`)

## Continuous Integration

### GitHub Actions

The `.github/workflows/ci-cd.yml` includes a test job:

```yaml
test:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - uses: oven-sh/setup-bun@v1
    - run: bun install
    - run: bun test
```

### Pre-commit Hooks (Optional)

Add to `package.json`:

```json
{
  "husky": {
    "hooks": {
      "pre-commit": "bun test",
      "pre-push": "bun test:coverage"
    }
  }
}
```

## Common Testing Patterns

### Testing Async Operations

```typescript
it('should fetch products', async () => {
  const mockProducts = [{ id: 1, title: 'Product' }];
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: async () => ({ products: mockProducts }),
    })
  );

  const result = await getProducts();
  expect(result.products).toEqual(mockProducts);
});
```

### Testing Error Handling

```typescript
it('should handle fetch errors', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: false })
  );

  await expect(getProducts()).rejects.toThrow('Failed to fetch products');
});
```

### Testing User Events

```typescript
it('should update quantity on input change', async () => {
  const user = userEvent.setup();
  render(<QuantityInput />);
  
  const input = screen.getByRole('spinbutton');
  await user.clear(input);
  await user.type(input, '5');
  
  expect(input).toHaveValue(5);
});
```

### Testing localStorage

```typescript
beforeEach(() => {
  localStorage.clear();
});

it('should persist cart to localStorage', () => {
  const { result } = renderHook(() => useCart(), { wrapper: CartProvider });
  
  act(() => {
    result.current.addItem(mockItem);
  });
  
  expect(localStorage.setItem).toHaveBeenCalledWith(
    'cart',
    JSON.stringify([mockItem])
  );
});
```

## Debugging Tests

### Running Specific Tests

```bash
# Run tests in a specific file
bun test src/lib/__tests__/api.test.ts

# Run tests matching a pattern
bun test --testNamePattern="should add item"

# Run tests in a specific directory
bun test src/lib/__tests__/
```

### Using `console.log` in Tests

```typescript
it('should debug component state', () => {
  const { container } = render(<MyComponent />);
  console.log(container.innerHTML); // View rendered HTML
  screen.debug(); // Pretty print current DOM
});
```

### Debugging Failed Tests

1. Check the error message and stack trace
2. Use `screen.debug()` to view the current DOM
3. Add `console.log` statements to inspect values
4. Run the specific test in isolation
5. Check mock implementations

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Next.js Testing](https://nextjs.org/docs/testing)

## Getting Help

- Review existing tests in `__tests__` directories for examples
- Check Jest and Testing Library documentation
- Ask team members for guidance on testing patterns
- Review test failures in CI/CD pipeline for insights

---

**Remember**: Good tests provide confidence, documentation, and enable safe refactoring. Write tests that provide value and focus on user behavior over implementation details.
