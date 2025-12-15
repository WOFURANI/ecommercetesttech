"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ProductCard } from "@/components/product-card";
import { AddToCartButton } from "@/components/add-to-cart-button";
import {
  Star,
  Truck,
  Shield,
  RotateCcw,
  ChevronRight,
  Package,
  ArrowRight,
  Heart,
  Share2,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ProductPageClient({ product, relatedProducts }: { product: any; relatedProducts: any[] }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);
  const savings = product.price - discountedPrice;

  return (
    <div className="min-h-screen">
      {/* Breadcrumb Navigation */}
      <motion.nav 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-8 overflow-x-auto font-medium"
      >
        <Link href="/" className="hover:text-foreground transition-colors whitespace-nowrap">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/products" className="hover:text-foreground transition-colors whitespace-nowrap">Products</Link>
        <span className="opacity-40">/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-foreground transition-colors capitalize whitespace-nowrap">
          {product.category}
        </Link>
        <span className="opacity-40">/</span>
        <span className="text-foreground truncate">{product.title}</span>
      </motion.nav>

      {/* Main Product Section */}
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-24">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:sticky lg:top-8 h-fit"
        >
          <div className="relative">
            <motion.div 
              className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-2xl shadow-2xl mb-4 cursor-zoom-in"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsImageZoomed(!isImageZoomed)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full"
                >
                  <Image
                    src={product.images[selectedImage] || product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-contain"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>
              
              {product.discountPercentage > 10 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-6 right-6 bg-gradient-to-br from-rose-500 to-orange-600 text-white px-6 py-3 rounded-full text-xs uppercase tracking-widest font-bold shadow-lg backdrop-blur-sm"
                >
                  {Math.round(product.discountPercentage)}% OFF
                </motion.div>
              )}
              
              <div className="absolute bottom-6 right-6 flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-colors"
                >
                  <Heart className="h-4 w-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {product.images.map((image: string, index: number) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative aspect-[3/4] overflow-hidden rounded-lg transition-all duration-300 ${
                      selectedImage === index 
                        ? "ring-2 ring-foreground shadow-lg opacity-100" 
                        : "opacity-50 hover:opacity-80"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`View ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="120px"
                    />
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:py-4"
        >
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground font-bold bg-muted px-3 py-1.5 rounded-full">
                {product.brand || product.category}
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground/60 font-medium">
                SKU: {product.sku}
              </span>
            </div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] mb-6 tracking-tight bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text"
            >
              {product.title}
            </motion.h1>
            
            {/* Rating */}
            <div className="flex items-center gap-5 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                  >
                    <Star
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-neutral-300"
                      }`}
                    />
                  </motion.div>
                ))}
              </div>
              <span className="text-sm font-semibold tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <div className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <span className="text-xs text-muted-foreground">
                {product.reviews.length} {product.reviews.length === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          </div>

          {/* Price */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-muted/50 to-muted p-8 mb-8 border border-border"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="font-serif text-5xl lg:text-6xl tracking-tighter tabular-nums font-bold">
                  ${discountedPrice.toFixed(2)}
                </span>
                {product.discountPercentage > 5 && (
                  <>
                    <span className="text-2xl text-muted-foreground/40 line-through tabular-nums">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      Save ${savings.toFixed(2)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Final Price</p>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-8"
          >
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-3 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              Description
            </h3>
            <p className="text-[15px] leading-[1.8] text-muted-foreground">
              {product.description}
            </p>
          </motion.div>

          {/* Stock Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-3 mb-8 p-4 bg-muted/50 rounded-xl"
          >
            <div className={`h-2 w-2 rounded-full ${product.stock > 0 ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
            <span className="text-sm font-semibold">
              {product.stock > 0 ? (
                <>
                  <span className="text-emerald-600 dark:text-emerald-400">{product.stock} units</span> available
                </>
              ) : (
                <span className="text-rose-600 dark:text-rose-400">Out of stock</span>
              )}
            </span>
          </motion.div>

          {/* Add to Cart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-12"
          >
            <AddToCartButton product={product} />
          </motion.div>

          {/* Product Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="space-y-5 p-6 bg-muted/30 rounded-2xl border border-border"
          >
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-4">Product Details</h3>
            
            <div className="flex gap-4 items-start group hover:bg-muted/50 -m-2 p-2 rounded-lg transition-colors">
              <div className="p-2.5 bg-background rounded-lg shadow-sm">
                <Truck className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold mb-1">Shipping</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{product.shippingInformation}</div>
              </div>
            </div>
            
            <div className="flex gap-4 items-start group hover:bg-muted/50 -m-2 p-2 rounded-lg transition-colors">
              <div className="p-2.5 bg-background rounded-lg shadow-sm">
                <Shield className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold mb-1">Warranty</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{product.warrantyInformation}</div>
              </div>
            </div>
            
            <div className="flex gap-4 items-start group hover:bg-muted/50 -m-2 p-2 rounded-lg transition-colors">
              <div className="p-2.5 bg-background rounded-lg shadow-sm">
                <RotateCcw className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold mb-1">Returns</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{product.returnPolicy}</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Reviews Section */}
      {product.reviews.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24 pt-16 border-t border-border"
        >
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl tracking-tight mb-2">
                Customer Reviews
              </h2>
              <p className="text-sm text-muted-foreground">
                What our customers are saying
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-lg tabular-nums">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">({product.reviews.length})</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.reviews.map((review: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-neutral-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed mb-4">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="pt-4 border-t border-border">
                  <div className="font-semibold text-sm">{review.reviewerName}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(review.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="pt-16 border-t border-border"
        >
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl tracking-tight capitalize mb-2">
                Similar Products
              </h2>
              <p className="text-sm text-muted-foreground">
                You might also like these {product.category} items
              </p>
            </div>
            <Link 
              href={`/products?category=${product.category}`}
              className="text-xs uppercase tracking-widest font-bold hover:text-primary transition-colors flex items-center gap-2 group"
            >
              View All
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((relatedProduct: any) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
}