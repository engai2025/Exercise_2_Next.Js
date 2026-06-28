type Product = {
  id: number;
  title: string;
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products");

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();

  return data.products;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="max-w-3xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <ul className="space-y-3">
        {products.slice(0, 5).map((product) => (
          <li
            key={product.id}
            className="border rounded-lg p-4"
          >
            {product.title}
          </li>
        ))}
      </ul>
    </main>
  );
}