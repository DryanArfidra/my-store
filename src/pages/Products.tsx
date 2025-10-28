import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useProduct } from "../hooks/useProducts";

export default function Products() {
  const { products, loading, error } = useProduct();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return products;
    return products.filter(p => p.title.toLowerCase().includes(term) || p.category.toLowerCase().includes(term));
  }, [products, q]);

  if (loading) return <div>Loading produk...</div>;
  if (error) return <div className="text-red-600">Error: {error}</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Produk</h1>
        <div>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari produk..." className="border p-2 rounded" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
