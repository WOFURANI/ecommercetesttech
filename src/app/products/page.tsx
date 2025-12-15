import { Suspense } from "react";
import { Metadata } from "next";
import { getProducts, searchProducts, getCategories } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { Pagination } from "@/components/pagination";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductsPageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    search?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: ProductsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const category = params.category;
  const search = params.search;

  let title = "All Products";
  let description = "Browse our complete collection of premium products.";

  if (category) {
    const formatted = category.charAt(0).toUpperCase() + category.slice(1);
    title = `${formatted} Products`;
    description = `Explore our curated ${formatted.toLowerCase()} collection.`;
  }

  if (search) {
    title = `Search: ${search}`;
    description = `Search results for "${search}"`;
  }

  return {
    title,
    description,
    openGraph: {
      title: `${title} | Luxe`,
      description,
    },
  };
}

const ITEMS_PER_PAGE = 12;

async function ProductsContent({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const category = params.category;
  const search = params.search;
  const skip = (page - 1) * ITEMS_PER_PAGE;

  let data;
  if (search) {
    data = await searchProducts(search, ITEMS_PER_PAGE, skip);
  } else {
    data = await getProducts(ITEMS_PER_PAGE, skip, category);
  }

  const totalPages = Math.ceil(data.total / ITEMS_PER_PAGE);

  return (
    <>
      {data.products.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">
            No products found. Try adjusting your search.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Suspense>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              basePath="/products"
            />
          </Suspense>
        </>
      )}
    </>
  );
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="aspect-square rounded-xl" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-6 w-1/3" />
        </div>
      ))}
    </div>
  );
}

export default async function ProductsPage(props: ProductsPageProps) {
  const params = await props.searchParams;
  const categories = await getCategories();

  const category = params.category;
  const search = params.search;

  let heading = "All Products";
  if (category) {
    const cat = categories.find((c) => c.slug === category);
    heading = cat?.name || category.charAt(0).toUpperCase() + category.slice(1);
  }
  if (search) {
    heading = `Search results for "${search}"`;
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">{heading}</h1>
        <p className="text-muted-foreground mt-1 md:mt-2 text-sm md:text-base">
          Discover our curated collection of premium products
        </p>
      </div>

      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsContent searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}