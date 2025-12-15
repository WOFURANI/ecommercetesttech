# E-Commerce Platform - Technical Documentation

## Overview

Modern e-commerce platform built with Next.js 16, featuring SEO optimization, dynamic product routing, seamless cart management, comprehensive unit testing, and automated CI/CD pipelines. Production-ready with Docker support and GitHub Actions integration.

## Table of Contents

- [Architecture & Key Decisions](#architecture--key-decisions)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [CI/CD & Deployment](#cicd--deployment)
- [Development](#development)
- [Performance Optimizations](#performance-optimizations)
- [Key Trade-offs Summary](#key-trade-offs-summary)

## Architecture & Key Decisions

### 1. Framework & Routing
- **Next.js 16 App Router**: Leverages React Server Components (RSC) for improved performance and SEO
- **Dynamic Product Routes**: Implemented slug-based URLs (`/products/1-essence-mascara-lash-princess`) for better SEO while maintaining backward compatibility with ID-based routes
- **Trade-off**: Dual routing support adds minimal complexity but significantly improves user experience and search rankings

### 2. SEO Implementation

#### URL Structure
```typescript
// Slug generation: ID + sanitized title
generateProductSlug(product) → "1-essence-mascara-lash-princess"
```
- **Rationale**: Combines unique ID prefix with descriptive slug for both reliability and SEO
- **Trade-off**: Slightly longer URLs, but prevents collisions and maintains readability

#### Metadata Strategy
- **Open Graph & Twitter Cards**: Complete social media preview support
- **Canonical URLs**: Prevents duplicate content penalties
- **JSON-LD Structured Data**: Product and Breadcrumb schemas for rich search results
- **Trade-off**: Increased initial HTML size (~2-3KB per page) for significantly better search visibility

#### Dynamic Sitemap (`src/app/sitemap.ts`)
```typescript
- Fetches 100+ products with slugged URLs
- Auto-includes category filter pages
- Sets proper priority (1.0 homepage, 0.8 products)
- Handles errors gracefully with static fallback
```
**Trade-off**: Build-time generation adds ~1-2s but ensures fresh search indexing

### 3. Image Optimization
- **Next.js Image Component**: Automatic WebP conversion, lazy loading, responsive sizing
- **Remote Patterns**: Whitelisted domains (Unsplash, DummyJSON) for security
- **Sizes Prop**: Optimized for responsive layouts
  ```typescript
  sizes="(max-width: 1024px) 100vw, 50vw"
  ```
- **Trade-off**: Initial setup complexity for significant performance gains (50-70% smaller images)

### 4. Data Fetching
- **Server Components**: API calls on server-side reduce client bundle and improve SEO
- **Revalidation Strategy**:
  - Products: 60s cache (frequent updates expected)
  - Categories: 1 hour cache (rarely change)
- **Trade-off**: Not real-time, but balances freshness with performance

### 5. State Management
- **Cart Context**: Client-side context for cart operations
- **LocalStorage Persistence**: Cart survives page refreshes
- **Trade-off**: Client-side state requires hydration step but provides instant interactions

### 6. Styling & Design
- **Tailwind CSS v4**: Utility-first with design tokens
- **shadcn/ui Components**: Pre-built accessible components reducing development time
- **Framer Motion**: Selective animations (card hover, button interactions)
- **Trade-off**: Larger CSS bundle initially, but excellent DX and consistency

### 7. Build Configuration

#### `next.config.ts`
```typescript
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'images.unsplash.com' },
    { protocol: 'https', hostname: 'cdn.dummyjson.com' }
  ]
}
```
- **Rationale**: Explicit hostname whitelisting prevents abuse
- **Removed**: `ignoreBuildErrors`, wildcard patterns for production safety

### 8. Type Safety
- **TypeScript Strict Mode**: Full type coverage across product, cart, and auth interfaces
- **Trade-off**: Stricter development but catches bugs early

## Tech Stack

### Core
- **Next.js 16** (React 19) - App Router with RSC
- **TypeScript 5** - Full type safety
- **Bun** - Fast JavaScript runtime

### UI/Styling
- **Tailwind CSS 4** - Utility-first CSS
- **shadcn/ui** - Radix UI component library
- **Framer Motion** - Animation library
- **Lucide React** - Icon system

### Testing
- **Jest 30** - Test runner
- **React Testing Library** - Component testing
- **@testing-library/jest-dom** - Custom matchers

### DevOps
- **Docker** - Multi-stage containerization
- **GitHub Actions** - CI/CD automation
- **Vercel** - Deployment platform
- **Trivy** - Security scanning

## Getting Started

### Prerequisites
- **Bun** 1.0+ or **Node.js** 20+
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ecommerce-nextjs-app

# Install dependencies
bun install

# Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Testing

This project includes comprehensive unit and integration tests with 70%+ coverage targets.

### Test Structure

```bash
# Run all tests
bun test

# Watch mode
bun test:watch

# Coverage report
bun test:coverage
```

### Test Coverage Thresholds

- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

See [TESTING.md](./TESTING.md) for detailed testing guidelines and best practices.

## CI/CD & Deployment

### GitHub Actions Workflows

The project includes comprehensive CI/CD pipelines in `.github/workflows/ci-cd.yml`:

#### Pipeline Jobs

1. **Lint & Type Check** ✅
   - ESLint validation
   - TypeScript type checking
   - Runs on every push and PR

2. **Build** 🏗️
   - Next.js production build
   - Dependency caching
   - Build artifact upload

3. **Test** 🧪
   - Jest test suite execution
   - Coverage reporting
   - Automatic PR comments

4. **Security Scan** 🔒
   - Trivy vulnerability scanning
   - SARIF report upload
   - GitHub Security tab integration

5. **Docker Build & Push** 🐳
   - Multi-stage Docker build
   - Push to GitHub Container Registry
   - Automatic versioning (SHA + latest)

6. **Deploy Preview** 🔍
   - Vercel preview deployments for PRs
   - Automatic comments with preview URL

7. **Deploy Production** 🚀
   - Automatic main branch deployments
   - Production URL updates

8. **Lighthouse CI** 📊
   - Post-deployment performance audits
   - SEO and accessibility checks

### Docker Deployment

#### Building Locally

```bash
# Build Docker image
docker build -t nextjs-ecommerce .

# Run container
docker run -p 3000:3000 nextjs-ecommerce
```

#### Multi-Stage Dockerfile

The project uses a three-stage build:
- **deps**: Dependency installation
- **builder**: Production build
- **runner**: Optimized runtime image (~100MB)

### Required Secrets

Configure these in GitHub Settings → Secrets and variables → Actions:

```yaml
VERCEL_TOKEN          # Vercel deployment token
VERCEL_ORG_ID         # Vercel organization ID
VERCEL_PROJECT_ID     # Vercel project ID
```

### Automated Dependency Updates

Dependabot is configured to automatically update:
- npm dependencies (weekly)
- GitHub Actions (weekly)
- Docker images (weekly)

See `.github/dependabot.yml` for configuration.

## Development

### Available Scripts

```bash
bun run dev           # Start dev server (Turbopack)
bun run build         # Production build
bun run start         # Start production server
bun run lint          # Run ESLint
bun test              # Run tests
bun test:watch        # Watch mode
bun test:coverage     # Generate coverage report
```

### Code Quality

The project enforces code quality through:
- **ESLint**: JavaScript/TypeScript linting
- **TypeScript**: Strict type checking
- **Prettier**: Code formatting (via ESLint)
- **Jest**: Automated testing

### Project Structure

```bash
# Run all tests
bun test

# Watch mode
bun test:watch

# Coverage report
bun test:coverage
```

### Test Coverage Thresholds

- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

See [TESTING.md](./TESTING.md) for detailed testing guidelines and best practices.

## CI/CD & Deployment

### GitHub Actions Workflows

The project includes comprehensive CI/CD pipelines in `.github/workflows/ci-cd.yml`:

#### Pipeline Jobs

1. **Lint & Type Check** ✅
   - ESLint validation
   - TypeScript type checking
   - Runs on every push and PR

2. **Build** 🏗️
   - Next.js production build
   - Dependency caching
   - Build artifact upload

3. **Test** 🧪
   - Jest test suite execution
   - Coverage reporting
   - Automatic PR comments

4. **Security Scan** 🔒
   - Trivy vulnerability scanning
   - SARIF report upload
   - GitHub Security tab integration

5. **Docker Build & Push** 🐳
   - Multi-stage Docker build
   - Push to GitHub Container Registry
   - Automatic versioning (SHA + latest)

6. **Deploy Preview** 🔍
   - Vercel preview deployments for PRs
   - Automatic comments with preview URL

7. **Deploy Production** 🚀
   - Automatic main branch deployments
   - Production URL updates

8. **Lighthouse CI** 📊
   - Post-deployment performance audits
   - SEO and accessibility checks

### Docker Deployment

#### Building Locally

```bash
# Build Docker image
docker build -t nextjs-ecommerce .

# Run container
docker run -p 3000:3000 nextjs-ecommerce
```

#### Multi-Stage Dockerfile

The project uses a three-stage build:
- **deps**: Dependency installation
- **builder**: Production build
- **runner**: Optimized runtime image (~100MB)

### Required Secrets

Configure these in GitHub Settings → Secrets and variables → Actions:

```yaml
VERCEL_TOKEN          # Vercel deployment token
VERCEL_ORG_ID         # Vercel organization ID
VERCEL_PROJECT_ID     # Vercel project ID
```

### Automated Dependency Updates

Dependabot is configured to automatically update:
- npm dependencies (weekly)
- GitHub Actions (weekly)
- Docker images (weekly)

See `.github/dependabot.yml` for configuration.

## Development

### Available Scripts

```bash
bun run dev           # Start dev server (Turbopack)
bun run build         # Production build
bun run start         # Start production server
bun run lint          # Run ESLint
bun test              # Run tests
bun test:watch        # Watch mode
bun test:coverage     # Generate coverage report
```

### Code Quality

The project enforces code quality through:
- **ESLint**: JavaScript/TypeScript linting
- **TypeScript**: Strict type checking
- **Prettier**: Code formatting (via ESLint)
- **Jest**: Automated testing

### Project Structure

```bash
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── products/          # Product pages
│   ├── cart/              # Cart page
│   └── checkout/          # Checkout flow
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── __tests__/        # Component tests
├── lib/                   # Utilities
│   ├── api.ts            # API client
│   ├── cart-context.tsx  # Cart state
│   ├── utils.ts          # Helper functions
│   └── __tests__/        # Utility tests
└── hooks/                 # Custom React hooks
```

## Performance Optimizations

1. **Code Splitting**: Automatic route-based chunking
2. **Prefetching**: Next.js Link components prefetch visible routes
3. **Compression**: Vercel edge network handles gzip/brotli
4. **ISR (Incremental Static Regeneration)**: Product pages regenerate every 60s
5. **Image Optimization**: WebP conversion, lazy loading, responsive sizing
6. **Server Components**: Reduce client bundle size

### Lighthouse Scores (Target)
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 100

## Key Trade-offs Summary

| Decision | Benefit | Cost |
|----------|---------|------|
| Slug-based URLs | SEO + UX | Minimal route logic |
| JSON-LD schemas | Rich search results | +2-3KB HTML |
| Dynamic sitemap | Fresh indexing | +1-2s build time |
| Image optimization | 50-70% smaller images | Setup complexity |
| 60s ISR cache | Fast responses | 1-min stale data |
| Client cart context | Instant interactions | Hydration delay |
| Comprehensive testing | Code reliability | Test maintenance |
| Docker builds | Reproducible deploys | Build time overhead |

## Maintenance Notes

- **API Dependency**: Currently uses DummyJSON (free tier). Monitor rate limits.
- **Image Hosts**: Unsplash/DummyJSON may change. Consider migrating to CDN.
- **Next.js Updates**: Keep dependencies current for security and performance.
- **Test Coverage**: Maintain 70%+ coverage on new features
- **Security**: Review Trivy scan results in GitHub Security tab

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests: `bun test`
4. Run linter: `bun run lint`
5. Open a pull request
6. CI/CD pipeline will automatically validate

---

**Maintained by**: Development Team  
**Last Updated**: December 2025  
**License**: MIT