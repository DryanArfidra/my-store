import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";
import { useAuth } from "../hooks/useAuth";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { products } = useProduct();
  const navigate = useNavigate();
  const { user } = useAuth();

  const product = products.find(p => p.id === Number(id));
  if (!product) return <div>Produk tidak ditemukan</div>;

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex gap-6">
        <div className="w-1/3 flex items-center">
          <img src={product.image} alt={product.title} className="max-h-80 object-contain" />
        </div>
        <div className="w-2/3">
          <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
          <p className="text-sm text-gray-500 mb-2">{product.category}</p>
          <p className="mb-4">{product.description}</p>
          <div className="font-bold text-xl mb-4">Rp {Math.round(product.price * 15000).toLocaleString()}</div>

          <div className="flex gap-3">
            <button className="px-4 py-2 bg-green-600 text-white rounded">Add to Cart</button>
            {user && (
              <button className="px-4 py-2 border rounded" onClick={() => navigate("/dashboard")}>Edit (Admin)</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
