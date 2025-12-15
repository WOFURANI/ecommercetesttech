import { Product, ProductsResponse, Category, AuthResponse } from "./types";

const API_BASE = "https://dummyjson.com";

export function generateProductSlug(product: Product): string {
  const slug = product.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${product.id}-${slug}`;
}

export function getProductIdFromSlug(slug: string): number {
  const id = slug.split('-')[0];
  return parseInt(id, 10);
}

export async function getProducts(
  limit = 12,
  skip = 0,
  category?: string
): Promise<ProductsResponse> {
  const url = category
    ? `${API_BASE}/products/category/${category}?limit=${limit}&skip=${skip}`
    : `${API_BASE}/products?limit=${limit}&skip=${skip}`;
  
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProduct(id: number): Promise<Product> {
  const res = await fetch(`${API_BASE}/products/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}

export async function searchProducts(query: string, limit = 12, skip = 0): Promise<ProductsResponse> {
  const res = await fetch(`${API_BASE}/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to search products");
  return res.json();
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${API_BASE}/products/categories`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

export async function loginUser(username: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 30 }),
  });
  if (!res.ok) throw new Error("Invalid credentials");
  return res.json();
}

export async function getCurrentUser(token: string): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to get user");
  return res.json();
}