import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProducts, getProductIdFromSlug, generateProductSlug } from "@/lib/api";
import { ProductPageClient } from "@/components/product-page-client";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const productId = id.includes('-') ? getProductIdFromSlug(id) : Number(id);
  
  try {
    const product = await getProduct(productId);
    const discountedPrice = product.price * (1 - product.discountPercentage / 100);
    const productSlug = generateProductSlug(product);
    const productUrl = `https://yourdomain.com/products/${productSlug}`;
    
    return {
      title: `${product.title} | Luxe - Premium ${product.category}`,
      description: product.description,
      keywords: [product.title, product.category, product.brand, ...product.tags].filter((k): k is string => Boolean(k)),
      authors: [{ name: 'Luxe' }],
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      alternates: {
        canonical: productUrl,
      },
      openGraph: {
        type: 'website',
        url: productUrl,
        title: `${product.title} | Luxe`,
        description: product.description,
        siteName: 'Luxe',
        images: [
          {
            url: product.thumbnail,
            width: 1200,
            height: 630,
            alt: product.title,
          },
          ...product.images.slice(0, 3).map(img => ({
            url: img,
            alt: product.title,
          })),
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${product.title} | Luxe`,
        description: product.description,
        images: [product.thumbnail],
      },
      other: {
        'product:price:amount': discountedPrice.toFixed(2),
        'product:price:currency': 'USD',
        'product:availability': product.stock > 0 ? 'in stock' : 'out of stock',
        'product:brand': product.brand || product.category,
        'product:condition': 'new',
      },
    };
  } catch {
    return {
      title: "Product Not Found | Luxe",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = id.includes('-') ? getProductIdFromSlug(id) : Number(id);
  let product;

  try {
    product = await getProduct(productId);
  } catch {
    notFound();
  }

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);
  const relatedProducts = await getProducts(4, 0, product.category);
  const filteredRelated = relatedProducts.products.filter((p) => p.id !== product.id);
  const productSlug = generateProductSlug(product);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images,
    brand: {
      '@type': 'Brand',
      name: product.brand || product.category,
    },
    offers: {
      '@type': 'Offer',
      url: `https://yourdomain.com/products/${productSlug}`,
      priceCurrency: 'USD',
      price: discountedPrice.toFixed(2),
      priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'US',
        },
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating.toFixed(1),
      reviewCount: product.reviews.length,
      bestRating: '5',
      worstRating: '1',
    },
    review: product.reviews.map((review: any) => ({
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating.toString(),
        bestRating: '5',
        worstRating: '1',
      },
      author: {
        '@type': 'Person',
        name: review.reviewerName,
      },
      reviewBody: review.comment,
      datePublished: review.date,
    })),
    sku: product.sku,
    category: product.category,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://yourdomain.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: 'https://yourdomain.com/products',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.category,
        item: `https://yourdomain.com/products?category=${product.category}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: product.title,
        item: `https://yourdomain.com/products/${productSlug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="container mx-auto px-4 py-8 md:py-12">
        <ProductPageClient product={product} relatedProducts={filteredRelated} />
      </div>
    </>
  );
}