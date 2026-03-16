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

          <h1 className="text-2xl font-bold">Products</h1>

          <p className="text-gray-500 text-sm">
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

      <div className="bg-white p-4 rounded-lg border">

        <div className="relative w-96">

          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />

          <input
            type="text"
            placeholder="Search product..."
            className="pl-10 pr-4 py-2 border rounded-lg w-full"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>

      </div>

      {/* Table */}

      <div className="bg-white rounded-lg border overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-50 text-sm">

            <tr>

              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">SKU</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Supplier</th>
              <th className="p-3 text-left">Stock</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-right">Actions</th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td colSpan="7" className="p-6 text-center">
                  Loading products...
                </td>

              </tr>

            ) : filteredProducts.length === 0 ? (

              <tr>

                <td colSpan="7" className="p-6 text-center">
                  No products found
                </td>

              </tr>

            ) : (

              filteredProducts.map(product => (

                <tr key={product._id} className="border-t">

                  <td className="p-3">{product.name}</td>

                  <td className="p-3">{product.sku}</td>

                  <td className="p-3">
                    {product.category || "No Category"}
                  </td>

                  <td className="p-3">
                    {product.supplier || "No Supplier"}
                  </td>

                  <td className="p-3">{product.quantity}</td>

                  <td className="p-3">
                    ${product.price?.toFixed(2)}
                  </td>

                  <td className="p-3 text-right flex justify-end gap-2">

                    <button
                      onClick={()=>handleEdit(product)}
                      className="text-blue-600"
                    >
                      <Edit2 size={18}/>
                    </button>

                    <button
                      onClick={()=>handleDelete(product._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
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