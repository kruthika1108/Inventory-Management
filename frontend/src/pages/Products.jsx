import React, { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";

import productService from "../services/productService";
import ProductModal from "../components/products/ProductModal";
import Button from "../components/common/Button";

const Products = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {

    try {

      setLoading(true);

      const data = await productService.getAll();

      setProducts(data);

    } catch {

      toast.error("Failed to load products");

    } finally {

      setLoading(false);

    }

  };

  const handleEdit = (product) => {

    setEditingProduct(product);
    setModalOpen(true);

  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this product?")) return;

    try {

      await productService.delete(id);

      toast.success("Product deleted");

      fetchProducts();

    } catch {

      toast.error("Delete failed");

    }

  };

  const filteredProducts = products.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.sku?.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="space-y-6">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Products</h1>

          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Manage your inventory items
          </p>

        </div>

        <Button
          onClick={() => {
            setEditingProduct(null);
            setModalOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Plus size={18} />
          Add Product
        </Button>

      </div>

      {/* Search */}

      <div className="bg-white dark:bg-dark-800 p-4 rounded-lg border border-gray-200 dark:border-dark-700 transition-colors">

        <div className="relative w-96">

          <Search className="absolute left-3 top-2.5 text-gray-400 dark:text-gray-500" size={18} />

          <input
            type="text"
            placeholder="Search product..."
            className="pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg w-full bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 focus:outline-none transition-all"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>

      </div>

      {/* Table */}

      <div className="bg-white dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-dark-700 overflow-hidden transition-colors">

        <table className="w-full">

          <thead className="bg-gray-50 dark:bg-dark-900 text-sm">

            <tr>

              <th className="p-3 text-left text-gray-600 dark:text-gray-400 font-semibold">Name</th>
              <th className="p-3 text-left text-gray-600 dark:text-gray-400 font-semibold">SKU</th>
              <th className="p-3 text-left text-gray-600 dark:text-gray-400 font-semibold">Category</th>
              <th className="p-3 text-left text-gray-600 dark:text-gray-400 font-semibold">Supplier</th>
              <th className="p-3 text-left text-gray-600 dark:text-gray-400 font-semibold">Stock</th>
              <th className="p-3 text-left text-gray-600 dark:text-gray-400 font-semibold">Price</th>
              <th className="p-3 text-right text-gray-600 dark:text-gray-400 font-semibold">Actions</th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td colSpan="7" className="p-6 text-center text-gray-500 dark:text-gray-400">
                  <div className="flex justify-center items-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-600"></div>
                    Loading products...
                  </div>
                </td>

              </tr>

            ) : filteredProducts.length === 0 ? (

              <tr>

                <td colSpan="7" className="p-6 text-center text-gray-500 dark:text-gray-400">
                  No products found
                </td>

              </tr>

            ) : (

              filteredProducts.map(product => (

                <tr key={product._id} className="border-t border-gray-100 dark:border-dark-700 hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">

                  <td className="p-3 text-gray-900 dark:text-gray-100 font-medium">{product.name}</td>

                  <td className="p-3 text-gray-600 dark:text-gray-400 font-mono text-sm">{product.sku}</td>

                  <td className="p-3 text-gray-600 dark:text-gray-400">
                    {product.category?.name || "No Category"}
                  </td>

                  <td className="p-3 text-gray-600 dark:text-gray-400">
                    {product.supplier?.name || "No Supplier"}
                  </td>

                  <td className="p-3 text-gray-900 dark:text-gray-100 font-semibold">{product.quantity}</td>

                  <td className="p-3 text-gray-600 dark:text-gray-400">
                    ${product.price?.toFixed(2)}
                  </td>

                  <td className="p-3 text-right flex justify-end gap-2">

                    <button
                      onClick={()=>handleEdit(product)}
                      className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-lg transition-colors"
                    >
                      <Edit2 size={18}/>
                    </button>

                    <button
                      onClick={()=>handleDelete(product._id)}
                      className="bg-red-500 dark:bg-red-600 text-white px-3 py-1 rounded hover:bg-red-600 dark:hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      {/* Modal */}

      <ProductModal
        isOpen={isModalOpen}
        onClose={()=>setModalOpen(false)}
        productToEdit={editingProduct}
        onSuccess={fetchProducts}
      />

    </div>

  );

};

export default Products;