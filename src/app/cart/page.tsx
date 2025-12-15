"use client";

import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, total } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-2xl mx-auto">
          <Card className="border-2">
            <CardContent className="flex flex-col items-center justify-center py-12 md:py-16 gap-4 md:gap-6">
              <div className="h-24 w-24 md:h-32 md:w-32 rounded-full bg-muted flex items-center justify-center">
                <ShoppingBag className="h-12 w-12 md:h-16 md:w-16 text-muted-foreground" />
              </div>
              <div className="text-center space-y-1 md:space-y-2">
                <h2 className="text-xl md:text-2xl font-bold">Your cart is empty</h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Start shopping to add items to your cart
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button size="lg" asChild>
                  <Link href="/products">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Browse Products
                  </Link>
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      <div className="mb-6 md:mb-8">
        <motion.div
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Button variant="ghost" asChild>
            <Link href="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Link>
          </Button>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg md:text-xl">Shopping Cart ({totalItems} items)</CardTitle>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearCart}
                  className="text-destructive hover:text-destructive text-xs md:text-sm"
                >
                  Clear Cart
                </Button>
              </motion.div>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex gap-3 md:gap-6 py-4 md:py-6 border-b last:border-0">
                      <div className="relative h-20 w-20 md:h-32 md:w-32 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <Image
                          src={item.thumbnail}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 space-y-2 md:space-y-3 min-w-0">
                        <div>
                          <h3 className="font-semibold text-sm md:text-lg line-clamp-2">{item.title}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-bold text-lg md:text-xl">
                              ${item.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4">
                          <div className="flex items-center gap-2 border rounded-lg">
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 md:h-9 md:w-9"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="h-3 w-3 md:h-4 md:w-4" />
                              </Button>
                            </motion.div>
                            <span className="text-sm md:text-base font-semibold w-8 md:w-10 text-center">
                              {item.quantity}
                            </span>
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 md:h-9 md:w-9"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3 md:h-4 md:w-4" />
                              </Button>
                            </motion.div>
                          </div>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItem(item.id)}
                              className="text-destructive hover:text-destructive text-xs md:text-sm"
                            >
                              <Trash2 className="mr-1 md:mr-2 h-3 w-3 md:h-4 md:w-4" />
                              Remove
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                      <div className="text-right hidden sm:block">
                        <p className="font-bold text-lg md:text-xl">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm md:text-base">
                  <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                  <span className="font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm md:text-base">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-emerald-600">FREE</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-base md:text-lg font-semibold">Total</span>
                  <span className="text-xl md:text-2xl font-bold">${total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-3">
              <motion.div
                className="w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button size="lg" className="w-full" asChild>
                  <Link href="/checkout">
                    Proceed to Checkout
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
              <p className="text-xs text-center text-muted-foreground">
                Secure checkout • 256-bit SSL encryption
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}