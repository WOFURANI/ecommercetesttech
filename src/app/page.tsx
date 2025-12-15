import Link from "next/link";
import Image from "next/image";
import { getProducts, getCategories } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, Shield, HeartHandshake, RotateCcw } from "lucide-react";

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getProducts(8, 0),
    getCategories(),
  ]);

  const heroCategories = categories.slice(0, 4);

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(244,63,94,0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 py-12 md:py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/80 backdrop-blur border border-amber-200/50 text-xs md:text-sm font-medium text-amber-700">
                New Collection Available
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
                Discover{" "}
                <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent">
                  Premium
                </span>{" "}
                Products
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-lg">
                Explore our curated collection of high-quality products. From beauty essentials to luxury fragrances, find everything you need.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
                <Button size="lg" asChild className="gap-2 w-full sm:w-auto">
                  <Link href="/products">
                    Shop Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                  <Link href="/products?category=beauty">
                    Browse Beauty
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative order-first lg:order-last">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-rose-400 rounded-3xl blur-3xl opacity-20" />
              <div className="relative aspect-square rounded-2xl md:rounded-3xl overflow-hidden bg-white shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=800&fit=crop"
                  alt="Premium shopping experience"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 border-b border-border/40">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="flex flex-col items-center text-center gap-2 md:gap-3">
              <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-amber-100 flex items-center justify-center">
                <Truck className="h-5 w-5 md:h-6 md:w-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">Free Shipping</h3>
                <p className="text-xs md:text-sm text-muted-foreground">On orders over $50</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-2 md:gap-3">
              <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-rose-100 flex items-center justify-center">
                <Shield className="h-5 w-5 md:h-6 md:w-6 text-rose-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">Secure Payment</h3>
                <p className="text-xs md:text-sm text-muted-foreground">100% secure checkout</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-2 md:gap-3">
              <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <HeartHandshake className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">Quality Promise</h3>
                <p className="text-xs md:text-sm text-muted-foreground">Premium products only</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-2 md:gap-3">
              <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                <RotateCcw className="h-5 w-5 md:h-6 md:w-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">Easy Returns</h3>
                <p className="text-xs md:text-sm text-muted-foreground">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-10 gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">Shop by Category</h2>
              <p className="text-muted-foreground mt-1 md:mt-2 text-sm md:text-base">
                Browse our most popular categories
              </p>
            </div>
            <Button variant="outline" asChild className="hidden md:flex">
              <Link href="/products">
                View All Categories
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
            {heroCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="group relative aspect-[4/5] rounded-xl md:rounded-2xl overflow-hidden bg-muted"
              >
                <Image
                  src={`https://images.unsplash.com/photo-${category.slug === "beauty" ? "1596462502278-27bfdc403348" : category.slug === "fragrances" ? "1541643600914-78b084683601" : category.slug === "furniture" ? "1555041469-a586c61ea9bc" : "1523275335684-37898b6baf30"}?w=400&h=500&fit=crop`}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 lg:p-6">
                  <h3 className="text-white text-base md:text-lg lg:text-xl font-semibold capitalize">
                    {category.name}
                  </h3>
                  <p className="text-white/80 text-xs md:text-sm mt-0.5 md:mt-1 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Shop now
                    <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-10 gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">Featured Products</h2>
              <p className="text-muted-foreground mt-1 md:mt-2 text-sm md:text-base">
                Handpicked products just for you
              </p>
            </div>
            <Button variant="outline" asChild className="hidden md:flex">
              <Link href="/products">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-6 md:mt-8 text-center md:hidden">
            <Button asChild>
              <Link href="/products">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-gradient-to-br from-amber-600 to-rose-600 p-6 md:p-12 lg:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
            <div className="relative max-w-2xl">
              <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-white mb-3 md:mb-4">
                Join Our Newsletter
              </h2>
              <p className="text-white/90 text-sm md:text-base lg:text-lg mb-6 md:mb-8">
                Subscribe to get special offers, free giveaways, and exclusive deals.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 md:px-6 py-2.5 md:py-3 rounded-full bg-white/20 backdrop-blur border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm md:text-base"
                />
                <Button size="lg" variant="secondary" className="rounded-full px-6 md:px-8">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}