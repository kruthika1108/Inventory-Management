import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

import Input from "../common/Input";
import Button from "../common/Button";
import productService from "../../services/productService";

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
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data);
    } catch {
      toast.error("Failed to load categories");
    }
  };

  useEffect(() => {

    if (productToEdit) {

      const fields = [
        "name",
        "sku",
        "category",
        "supplier",
        "quantity",
        "price",
        "description"
      ];

      fields.forEach((field) =>
        setValue(field, productToEdit[field])
      );

    } else {
      reset();
    }

  }, [productToEdit, reset, setValue, isOpen]);

  const onSubmit = async (data) => {

    try {

      if (productToEdit) {
        await productService.update(productToEdit._id, data);
        toast.success("Product updated successfully");
      } else {
        await productService.create(data);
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
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl">

              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b">

                <h3 className="text-xl font-bold">
                  {productToEdit ? "Edit Product" : "Add New Product"}
                </h3>

                <button onClick={onClose}>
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
                    <label className="block text-sm font-medium mb-1">
                      Category
                    </label>

                    <select
                      {...register("category")}
                      className="w-full border rounded-lg px-4 py-2"
                    >
                      <option value="">Select Category</option>

                      {categories.map((cat) => (
                        <option key={cat._id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>

                    {errors.category && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.category.message}
                      </p>
                    )}

                  </div>

                  {/* SUPPLIER INPUT */}

                  <Input
                    label="Supplier"
                    placeholder="e.g. Tech Corp"
                    error={errors.supplier}
                    {...register("supplier")}
                  />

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

                  <label className="block text-sm font-medium mb-1">
                    Description
                  </label>

                  <textarea
                    {...register("description")}
                    className="w-full border rounded-lg px-4 py-2 min-h-[100px]"
                    placeholder="Enter product description..."
                  />

                </div>

                {/* BUTTONS */}

                <div className="flex justify-end gap-3 pt-4 border-t">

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