import React from "react";
import {type Product } from "../types";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm p-4 transition-all hover:shadow-md"
    >
      <Link to={`/products/${product.id}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="h-40 flex items-center justify-center mb-3"
        >
          <img
            src={product.image}
            alt={product.title}
            className="max-h-36 object-contain"
          />
        </motion.div>
      </Link>
      <h3 className="font-semibold text-gray-800 truncate mb-1">{product.title}</h3>
      <p className="text-sm text-gray-500 mb-3">{product.category}</p>
      <div className="flex items-center justify-between">
        <div className="font-bold text-blue-700">
          Rp {Math.round(product.price * 15000).toLocaleString()}
        </div>
        <Link
          to={`/products/${product.id}`}
          className="text-sm px-3 py-1.5 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 transition"
        >
          Detail
        </Link>
      </div>
    </motion.div>
  );
};

export default React.memo(ProductCard);
