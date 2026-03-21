import React, { useEffect, useState } from "react";
import { Trash2, Plus, Edit2, Search, X } from "lucide-react";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import api from "../services/api";
import Button from "../components/common/Button";

const Suppliers = () => {

  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal state
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/suppliers");
      setSuppliers(res.data);
    } catch {
      toast.error("Failed to load suppliers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const openAddModal = () => {
    setEditingSupplier(null);
    setForm({ name: "", phone: "", email: "", address: "" });
    setModalOpen(true);
  };

  const openEditModal = (supplier) => {
    setEditingSupplier(supplier);
    setForm({
      name: supplier.name || "",
      phone: supplier.phone || "",
      email: supplier.email || "",
      address: supplier.address || ""
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Supplier name is required");
      return;
    }

    try {
      if (editingSupplier) {
        await api.put(`/suppliers/${editingSupplier._id}`, form);
        toast.success("Supplier updated");
      } else {
        await api.post("/suppliers", form);
        toast.success("Supplier added");
      }
      setModalOpen(false);
      fetchSuppliers();
    } catch {
      toast.error("Operation failed");
    }
  };

  const deleteSupplier = async (id) => {
    if (!window.confirm("Delete this supplier?")) return;
    try {
      await api.delete(`/suppliers/${id}`);
      toast.success("Supplier deleted");
      fetchSuppliers();
    } catch {
      toast.error("Delete failed");
    }
  };

  const filteredSuppliers = suppliers.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Suppliers
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Manage your suppliers and vendors
          </p>
        </div>

        <Button
          onClick={openAddModal}
          className="flex items-center gap-2"
        >
          <Plus size={18} />
          Add Supplier
        </Button>

      </div>

      {/* Search */}

      <div className="bg-white dark:bg-dark-800 p-4 rounded-lg border border-gray-200 dark:border-dark-700 transition-colors">

        <div className="relative w-96">

          <Search className="absolute left-3 top-2.5 text-gray-400 dark:text-gray-500" size={18} />

          <input
            type="text"
            placeholder="Search supplier..."
            className="pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg w-full bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 focus:outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      {/* Table */}

      <div className="bg-white dark:bg-dark-800 rounded-xl border border-gray-200 dark:border-dark-700 shadow-sm overflow-hidden transition-colors">

        <table className="w-full text-left">

          <thead className="bg-gray-50 dark:bg-dark-900 border-b border-gray-200 dark:border-dark-700">

            <tr className="text-sm text-gray-600 dark:text-gray-400">

              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="px-6 py-4 font-semibold">Email</th>
              <th className="px-6 py-4 font-semibold">Phone</th>
              <th className="px-6 py-4 font-semibold">Address</th>
              <th className="px-6 py-4 text-right font-semibold">Actions</th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                  <div className="flex justify-center items-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-600"></div>
                    Loading suppliers...
                  </div>
                </td>
              </tr>

            ) : filteredSuppliers.length === 0 ? (

              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500 dark:text-gray-400">
                  No suppliers found
                </td>
              </tr>

            ) : (

              filteredSuppliers.map((supplier) => (

                <tr key={supplier._id} className="border-b border-gray-100 dark:border-dark-700 hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">

                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">
                    {supplier.name}
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">
                    {supplier.email || "—"}
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">
                    {supplier.phone || "—"}
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">
                    {supplier.address || "—"}
                  </td>

                  <td className="px-6 py-4 text-right flex justify-end gap-2">

                    <button
                      onClick={() => openEditModal(supplier)}
                      className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-lg transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>

                    <button
                      onClick={() => deleteSupplier(supplier._id)}
                      className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      {/* Supplier Modal */}

      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-gray-900/50 dark:bg-black/60 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-xl dark:shadow-2xl dark:shadow-black/30 w-full max-w-lg border border-transparent dark:border-dark-700">

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-dark-700">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {editingSupplier ? "Edit Supplier" : "Add New Supplier"}
                  </h3>
                  <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors">
                    <X size={20} />
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Supplier Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Tech Corp"
                      className="w-full border border-gray-300 dark:border-dark-600 rounded-lg px-4 py-2 bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 focus:outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. contact@techcorp.com"
                      className="w-full border border-gray-300 dark:border-dark-600 rounded-lg px-4 py-2 bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone
                    </label>
                    <input
                      type="text"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. +1 234 567 890"
                      className="w-full border border-gray-300 dark:border-dark-600 rounded-lg px-4 py-2 bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Address
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="e.g. 123 Tech Lane, CA"
                      className="w-full border border-gray-300 dark:border-dark-600 rounded-lg px-4 py-2 bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-dark-700">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setModalOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">
                      {editingSupplier ? "Save Changes" : "Add Supplier"}
                    </Button>
                  </div>

                </form>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Suppliers;