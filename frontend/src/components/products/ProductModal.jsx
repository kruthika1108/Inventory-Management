import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { X, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

import Input from "../common/Input";
import Button from "../common/Button";
import productService from "../../services/productService";
import api from "../../services/api";

const schema = yup.object({
  name: yup.string().required("Product name is required"),
  sku: yup.string().required("SKU is required"),
  category: yup.string().required("Category is required"),
  quantity: yup.number().min(0).required(),
  price: yup.number().min(0).required(),
  supplier: yup.string(),
  description: yup.string()
});

const ProductModal = ({ isOpen, onClose, productToEdit, onSuccess }) => {

  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(schema)
  });

  useEffect(() => {
    if (isOpen) {
      fetchCategories();
      fetchSuppliers();
      setShowNewCategory(false);
      setNewCategoryName("");
    }
  }, [isOpen]);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch {
      toast.error("Failed to load categories");
    }
  };

  const fetchSuppliers = async () => {
    try {
      const res = await api.get("/suppliers");
      setSuppliers(res.data);
    } catch {
      toast.error("Failed to load suppliers");
    }
  };

  const handleAddCategory = async () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    try {
      const res = await api.post("/categories", { name: trimmed });
      setCategories((prev) => [...prev, res.data]);
      setValue("category", res.data._id);
      setShowNewCategory(false);
      setNewCategoryName("");
      toast.success(`Category "${trimmed}" added`);
    } catch {
      toast.error("Failed to add category");
    }
  };

  useEffect(() => {

    if (productToEdit) {
      setValue("name", productToEdit.name);
      setValue("sku", productToEdit.sku);
      setValue("category", productToEdit.category?._id || productToEdit.category || "");
      setValue("supplier", productToEdit.supplier?._id || productToEdit.supplier || "");
      setValue("quantity", productToEdit.quantity);
      setValue("price", productToEdit.price);
      setValue("description", productToEdit.description);
    } else {
      reset();
    }

  }, [productToEdit, reset, setValue, isOpen]);

  const onSubmit = async (data) => {

    // Clean up data: ensure empty strings for ObjectId fields are removed
    const cleanedData = {
      ...data,
      category: data.category || null,
      supplier: data.supplier || null,
    };

    try {

      if (productToEdit) {
        await productService.update(productToEdit._id, cleanedData);
        toast.success("Product updated successfully");
      } else {
        await productService.create(cleanedData);
        toast.success("Product created successfully");
      }

      onSuccess();
      onClose();
      reset();

    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-gray-900/50 dark:bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >

            <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-xl dark:shadow-2xl dark:shadow-black/30 w-full max-w-2xl border border-transparent dark:border-dark-700">

              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-dark-700">

                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {productToEdit ? "Edit Product" : "Add New Product"}
                </h3>

                <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors">
                  <X size={20} />
                </button>

              </div>

              {/* FORM */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="p-6 space-y-6"
              >

                {/* ROW 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <Input
                    label="Product Name"
                    placeholder="e.g. Wireless Mouse"
                    error={errors.name}
                    {...register("name")}
                  />

                  <Input
                    label="SKU"
                    placeholder="e.g. WM-001"
                    error={errors.sku}
                    {...register("sku")}
                  />

                </div>

                {/* ROW 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {/* CATEGORY DROPDOWN */}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Category
                    </label>

                    {!showNewCategory ? (
                      <>
                        <select
                          {...register("category")}
                          className="w-full border border-gray-300 dark:border-dark-600 rounded-lg px-4 py-2 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-800 focus:border-brand-500 dark:focus:border-brand-400 focus:outline-none transition-all appearance-auto cursor-pointer relative z-10"
                        >
                          <option value="">Select Category</option>

                          {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => setShowNewCategory(true)}
                          className="mt-1 text-xs text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
                        >
                          <Plus size={12} /> Add New Category
                        </button>
                      </>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newCategoryName}
                          onChange={(e) => setNewCategoryName(e.target.value)}
                          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAddCategory(); } }}
                          placeholder="New category name"
                          className="flex-1 border border-gray-300 dark:border-dark-600 rounded-lg px-4 py-2 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-800 focus:border-brand-500 dark:focus:border-brand-400 focus:outline-none transition-all"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={handleAddCategory}
                          className="px-3 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => { setShowNewCategory(false); setNewCategoryName(""); }}
                          className="px-3 py-2 bg-gray-200 dark:bg-dark-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-dark-500 transition-colors text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    )}

                    {errors.category && (
                      <p className="text-red-500 dark:text-red-400 text-xs mt-1">
                        {errors.category.message}
                      </p>
                    )}

                  </div>

                  {/* SUPPLIER DROPDOWN */}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Supplier
                    </label>

                    <select
                      {...register("supplier")}
                      className="w-full border border-gray-300 dark:border-dark-600 rounded-lg px-4 py-2 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-800 focus:border-brand-500 dark:focus:border-brand-400 focus:outline-none transition-all appearance-auto cursor-pointer relative z-10"
                    >
                      <option value="">Select Supplier</option>

                      {suppliers.map((sup) => (
                        <option key={sup._id} value={sup._id}>
                          {sup.name}
                        </option>
                      ))}
                    </select>

                    {errors.supplier && (
                      <p className="text-red-500 dark:text-red-400 text-xs mt-1">
                        {errors.supplier.message}
                      </p>
                    )}

                  </div>

                </div>

                {/* ROW 3 */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <Input
                    label="Quantity"
                    type="number"
                    placeholder="0"
                    error={errors.quantity}
                    {...register("quantity")}
                  />

                  <Input
                    label="Price ($)"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    error={errors.price}
                    {...register("price")}
                  />

                </div>

                {/* DESCRIPTION */}

                <div>

                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description
                  </label>

                  <textarea
                    {...register("description")}
                    className="w-full border border-gray-300 dark:border-dark-600 rounded-lg px-4 py-2 min-h-[100px] bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-800 focus:border-brand-500 dark:focus:border-brand-400 focus:outline-none transition-all"
                    placeholder="Enter product description..."
                  />

                </div>

                {/* BUTTONS */}

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-dark-700">

                  <Button
                    type="button"
                    variant="secondary"
                    onClick={onClose}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    isLoading={isSubmitting}
                  >
                    {productToEdit ? "Save Changes" : "Create Product"}
                  </Button>

                </div>

              </form>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;