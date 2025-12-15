import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/cart', '/checkout', '/order-confirmation'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/cart', '/checkout', '/order-confirmation'],
        crawlDelay: 0,
      },
    ],
    sitemap: 'https://yourdomain.com/sitemap.xml',
  };
}
