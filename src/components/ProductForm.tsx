import React, { useState, useEffect } from "react";
import type { NewProduct, Product } from "../types";
import { motion } from "framer-motion";

type Props = {
  initial?: Partial<Product>;
  onSubmit: (p: NewProduct) => void;
  onClose?: () => void;
};

const ProductForm: React.FC<Props> = ({ initial, onSubmit, onClose }) => {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [price, setPrice] = useState(initial?.price ?? 0);
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [image, setImage] = useState(initial?.image ?? "");

  useEffect(() => {
    if (initial) {
      setTitle(initial.title ?? "");
      setPrice(initial.price ?? 0);
      setDescription(initial.description ?? "");
      setCategory(initial.category ?? "");
      setImage(initial.image ?? "");
    }
  }, [initial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !category) return alert("Title dan Category wajib diisi!");
    onSubmit({ title, price, description, category, image });
    onClose?.();
  };

  return (
    <motion.form
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ duration: 0.3 }}
      onSubmit={handleSubmit}
      className="space-y-3 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-gray-200"
    >
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-400 rounded-lg p-2 mt-1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Price</label>
        <input
          type="number"
          value={price}
          onChange={e => setPrice(Number(e.target.value))}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-400 rounded-lg p-2 mt-1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Category</label>
        <input
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-400 rounded-lg p-2 mt-1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Image URL</label>
        <input
          value={image}
          onChange={e => setImage(e.target.value)}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-400 rounded-lg p-2 mt-1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-400 rounded-lg p-2 mt-1"
        />
      </div>

      <div className="flex gap-3 justify-end pt-2">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          Simpan
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 hover:bg-gray-100 rounded-lg transition"
          >
            Batal
          </button>
        )}
      </div>
    </motion.form>
  );
};

export default ProductForm;
