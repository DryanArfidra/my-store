import { useMemo, useState, useCallback } from "react";
import { useProduct } from "../hooks/useProducts";
import ProductForm from "../components/ProductForm";
import {type Product } from "../types";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const { products, addProduct, updateProduct, deleteProduct } = useProduct();
  const [editing, setEditing] = useState<Product | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const total = useMemo(() => products.length, [products]);

  const handleAdd = useCallback((p: any) => {
    addProduct(p);
    setShowAdd(false);
  }, [addProduct]);

  const handleUpdate = useCallback((p: any) => {
    if (!editing) return;
    updateProduct(editing.id, p);
    setEditing(null);
  }, [updateProduct, editing]);

  const handleDelete = useCallback((id: number) => {
    if (!confirm("Yakin ingin menghapus produk ini?")) return;
    deleteProduct(id);
  }, [deleteProduct]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-semibold">Dashboard Admin</h1>
        <div>Total Produk: <strong>{total}</strong></div>
      </div>

      {!showAdd ? (
        <button
          onClick={() => setShowAdd(true)}
          className="mb-5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          + Tambah Produk
        </button>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <ProductForm onSubmit={handleAdd} onClose={() => setShowAdd(false)} />
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <AnimatePresence>
          {products.map(p => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-md border border-gray-200"
            >
              <div className="h-36 flex items-center justify-center mb-3">
                <img src={p.image} alt={p.title} className="max-h-28 object-contain" />
              </div>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-500 mb-2">{p.category}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditing(p)}
                  className="px-3 py-1.5 border rounded-lg hover:bg-gray-100 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="px-3 py-1.5 border rounded-lg text-red-500 hover:bg-red-50 transition"
                >
                  Hapus
                </button>
              </div>

              <AnimatePresence>
                {editing?.id === p.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4"
                  >
                    <ProductForm initial={editing} onSubmit={handleUpdate} onClose={() => setEditing(null)} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
