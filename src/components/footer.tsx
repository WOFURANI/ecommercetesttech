import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="space-y-3 md:space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 md:h-6 md:w-6 text-amber-500 hidden md:flex" />
              <span className="text-lg md:text-xl font-bold tracking-tight">Luxe</span>
            </Link>
            <p className="text-xs md:text-sm text-muted-foreground">
              Premium products for the discerning shopper. Quality meets style.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">Shop</h3>
            <ul className="space-y-1.5 md:space-y-2">
              <li>
                <Link href="/products" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=beauty" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Beauty
                </Link>
              </li>
              <li>
                <Link href="/products?category=fragrances" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Fragrances
                </Link>
              </li>
              <li>
                <Link href="/products?category=furniture" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Furniture
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">Account</h3>
            <ul className="space-y-1.5 md:space-y-2">
              <li>
                <Link href="/login" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">Support</h3>
            <ul className="space-y-1.5 md:space-y-2">
              <li>
                <span className="text-xs md:text-sm text-muted-foreground">help@luxe.com</span>
              </li>
              <li>
                <span className="text-xs md:text-sm text-muted-foreground">1-800-LUXE</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-border/40">
          <p className="text-center text-xs md:text-sm text-muted-foreground">
            © {new Date().getFullYear()} Luxe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}