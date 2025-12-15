"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ShoppingBag, User, LogOut, Search, ShoppingCart, Loader2, Menu, X, Sparkles, Package, Home } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { searchProducts } from "@/lib/api";
import { Product } from "@/lib/types";
import Image from "next/image";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const { user, logout, isLoading } = useAuth();
  const { cart, openCart } = useCart();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchQuery.trim().length > 1) {
        setIsSearching(true);
        try {
          const results = await searchProducts(searchQuery.trim(), 5);
          setSearchResults(results.products);
          setShowResults(true);
        } catch (error) {
          console.error("Search error:", error);
          setSearchResults([]);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
        setShowResults(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const params = new URLSearchParams();
      params.set("search", searchQuery.trim());
      router.push(`/products?${params.toString()}`);
      setShowResults(false);
      setSearchQuery("");
      setMobileMenuOpen(false);
    }
  };

  const handleProductClick = (productId: number) => {
    router.push(`/products/${productId}`);
    setShowResults(false);
    setSearchQuery("");
    setMobileMenuOpen(false);
  };

  const handleCart=()=>{
    router.push('/cart')
  }

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 md:h-16 items-center justify-between px-4 gap-2 md:gap-4">
        <Link href="/" className="flex items-center gap-1.5 md:gap-2 flex-shrink-0">
          <ShoppingBag className="h-5 w-5 md:h-6 md:w-6 text-amber-500" />
          <span className="text-lg md:text-xl font-bold tracking-tight">Luxe</span>
        </Link>

        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          <Link
            href="/products"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            Products
          </Link>
          <Link
            href="/products?category=beauty"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            Beauty
          </Link>
          <Link
            href="/products?category=fragrances"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            Fragrances
          </Link>
          <Link
            href="/products?category=furniture"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            Furniture
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <form onSubmit={handleSearch} className="hidden sm:flex relative items-center gap-2">
            <div className="relative" ref={searchRef}>
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim().length > 1 && setShowResults(true)}
                className="w-40 md:w-64 pr-9 md:pr-10 text-sm"
              />
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-9 w-9"
              >
                {isSearching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
              </Button>

              {showResults && searchQuery.trim().length > 1 && (
                <div className="absolute top-full mt-2 w-[90vw] sm:w-[400px] max-h-[400px] md:max-h-[500px] overflow-y-auto bg-background border border-border rounded-lg shadow-lg right-0 sm:right-auto">
                  {isSearching ? (
                    <div className="p-4 flex items-center justify-center text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                      Searching...
                    </div>
                  ) : searchResults.length > 0 ? (
                    <div className="p-2">
                      {searchResults.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => handleProductClick(product.id)}
                          className="w-full flex items-center gap-2 md:gap-3 p-2 rounded-lg hover:bg-muted transition-colors text-left"
                        >
                          <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-md overflow-hidden bg-muted flex-shrink-0">
                            <Image
                              src={product.thumbnail}
                              alt={product.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs md:text-sm font-medium truncate">{product.title}</p>
                            <p className="text-xs text-muted-foreground">${product.price}</p>
                          </div>
                        </button>
                      ))}
                      <button
                        onClick={handleSearch}
                        className="w-full mt-2 p-2 text-xs md:text-sm text-center text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                      >
                        View all results
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 text-center text-sm text-muted-foreground">
                      No products found
                    </div>
                  )}
                </div>
              )}
            </div>
          </form>

          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 md:h-10 md:w-10"
            onClick={handleCart}
          >
            <ShoppingCart className="h-4 w-4 md:h-5 md:w-5" />
            {cart.totalItems > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-4 w-4 md:h-5 md:w-5 flex items-center justify-center p-0 text-[10px] md:text-xs"
              >
                {cart.totalItems}
              </Badge>
            )}
          </Button>

          {isLoading ? (
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-muted animate-pulse" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-7 w-7 md:h-8 md:w-8 rounded-full">
                  <Avatar className="h-7 w-7 md:h-8 md:w-8">
                    <AvatarImage src={user.image} alt={user.firstName} />
                    <AvatarFallback className="text-xs md:text-sm">
                      {user.firstName[0]}
                      {user.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 md:w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium text-sm md:text-base">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="w-[160px] md:w-[200px] truncate text-xs md:text-sm text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="cursor-pointer text-sm md:text-base">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" asChild size="sm" className="text-xs md:text-sm hidden sm:flex">
                <Link href="/login">
                  <User className="mr-1 md:mr-2 h-3 w-3 md:h-4 md:w-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              </Button>
            </div>
          )}

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden h-9 w-9">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[380px] p-0 bg-gradient-to-b from-background via-background to-muted/20">
              <div className="flex flex-col h-full">
                <div className="p-6 border-b border-border/40 bg-gradient-to-r from-amber-500/10 via-amber-600/5 to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    <ShoppingBag className="h-6 w-6 text-amber-500" />
                    <span className="text-xl font-bold tracking-tight">Luxe</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">Premium Shopping Experience</p>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-8">
                  <form onSubmit={handleSearch} className="relative mb-8">
                    <Input
                      type="search"
                      placeholder="Search luxury items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pr-10 h-12 rounded-xl border-2 focus:border-amber-500 bg-background/50 backdrop-blur-sm"
                    />
                    <Button
                      type="submit"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-12 w-12 hover:bg-amber-500/10 hover:text-amber-600"
                    >
                      <Search className="h-5 w-5" />
                    </Button>
                  </form>

                  <div className="space-y-2 mb-8">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4 px-3">
                      Navigation
                    </h3>
                    <Link
                      href="/"
                      onClick={handleNavClick}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-base font-semibold text-foreground hover:bg-amber-500/10 hover:text-amber-600 transition-all group"
                    >
                      <Home className="h-5 w-5 group-hover:scale-110 transition-transform" />
                      <span>Home</span>
                    </Link>
                    <Link
                      href="/products"
                      onClick={handleNavClick}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-base font-semibold text-foreground hover:bg-amber-500/10 hover:text-amber-600 transition-all group"
                    >
                      <Package className="h-5 w-5 group-hover:scale-110 transition-transform" />
                      <span>All Products</span>
                    </Link>
                  </div>

                  <div className="space-y-2 mb-8">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4 px-3">
                      Categories
                    </h3>
                    <Link
                      href="/products?category=beauty"
                      onClick={handleNavClick}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-base font-medium text-foreground hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-transparent hover:text-amber-600 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Sparkles className="h-5 w-5 text-pink-600" />
                      </div>
                      <span>Beauty</span>
                    </Link>
                    <Link
                      href="/products?category=fragrances"
                      onClick={handleNavClick}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-base font-medium text-foreground hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-transparent hover:text-amber-600 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Sparkles className="h-5 w-5 text-blue-600" />
                      </div>
                      <span>Fragrances</span>
                    </Link>
                    <Link
                      href="/products?category=furniture"
                      onClick={handleNavClick}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-base font-medium text-foreground hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-transparent hover:text-amber-600 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Package className="h-5 w-5 text-amber-600" />
                      </div>
                      <span>Furniture</span>
                    </Link>
                  </div>

                  {user ? (
                    <div className="p-4 rounded-xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/40">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="h-12 w-12 ring-2 ring-amber-500/20">
                          <AvatarImage src={user.image} alt={user.firstName} />
                          <AvatarFallback className="bg-gradient-to-br from-amber-500 to-amber-600 text-white font-bold">
                            {user.firstName[0]}{user.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <Button 
                        onClick={() => {
                          logout();
                          setMobileMenuOpen(false);
                        }} 
                        variant="outline" 
                        className="w-full justify-start gap-2 h-10 hover:bg-destructive/10 hover:text-destructive hover:border-destructive"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Button 
                        asChild 
                        className="w-full h-12 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 font-semibold text-base shadow-lg shadow-amber-500/25"
                      >
                        <Link href="/login" onClick={handleNavClick}>
                          <User className="mr-2 h-5 w-5" />
                          Sign In
                        </Link>
                      </Button>
                      <Button 
                        asChild 
                        variant="outline" 
                        className="w-full h-12 rounded-xl border-2 hover:bg-amber-500/5 hover:border-amber-500/50 font-semibold text-base"
                      >
                        <Link href="/register" onClick={handleNavClick}>
                          Register
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>

                <div className="p-6 border-t border-border/40 bg-gradient-to-t from-muted/30 to-transparent">
                  <p className="text-xs text-center text-muted-foreground">
                    © 2025 Luxe. Premium Shopping.
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}