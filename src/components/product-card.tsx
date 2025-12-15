"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";
import { motion } from "framer-motion";
import { generateProductSlug } from "@/lib/api";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);
  const productSlug = generateProductSlug(product);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);
    addItem({
      id: product.id,
      title: product.title,
      price: discountedPrice,
      thumbnail: product.thumbnail,
    });
    setIsAdding(false);
  };

  return (
    <motion.div 
      className="group block bg-card rounded-xl overflow-hidden border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8 }}
    >
      <Link href={`/products/${productSlug}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {product.discountPercentage > 10 && (
            <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">
              -{Math.round(product.discountPercentage)}%
            </Badge>
          )}
        </div>
      </Link>
      <div className="p-4 space-y-3">
        <Link href={`/products/${productSlug}`}>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            {product.category}
          </p>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {product.title}
          </h3>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="text-sm text-muted-foreground">
              {product.rating.toFixed(1)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-foreground">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discountPercentage > 5 && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
        </Link>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="w-full"
            size="sm"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}