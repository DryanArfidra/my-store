import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type{ Product, NewProduct } from "../types";

type ProductContextType = {
  products: Product[];
  loading: boolean;
  error: string | null;
  addProduct: (p: NewProduct) => void;
  updateProduct: (id: number, p: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  refetch: () => void;
};

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) throw new Error("Failed to fetch");
      const data: Product[] = await res.json();
      setProducts(data);
    } catch (err: any) {
      setError(err.message || "Error fetching");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addProduct = (p: NewProduct) => {
    // simulate by pushing to local state, generate id
    const id = products.length ? Math.max(...products.map(x => x.id)) + 1 : 1;
    const prod: Product = { ...p, id } as Product;
    setProducts(prev => [prod, ...prev]);
  };

  const updateProduct = (id: number, p: Partial<Product>) => {
    setProducts(prev => prev.map(item => item.id === id ? { ...item, ...p } : item));
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(item => item.id !== id));
  };

  return (
    <ProductContext.Provider value={{
      products, loading, error, addProduct, updateProduct, deleteProduct, refetch: fetchProducts
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProductContext must be used inside ProductProvider");
  return ctx;
};
