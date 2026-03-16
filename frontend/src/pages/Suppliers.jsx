import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Plus, Search } from "lucide-react";

const Suppliers = () => {

  const [suppliers, setSuppliers] = useState([]);
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");

  const fetchSuppliers = async () => {
    const res = await axios.get("http://localhost:5000/api/suppliers");
    setSuppliers(res.data);
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const addSupplier = async () => {

    if (!name) return;

    await axios.post("http://localhost:5000/api/suppliers", {
      name
    });

    setName("");
    fetchSuppliers();
  };

  const deleteSupplier = async (id) => {
    await axios.delete(`http://localhost:5000/api/suppliers/${id}`);
    fetchSuppliers();
  };

  const filteredSuppliers = suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex justify-between items-center">

        <h1 className="text-2xl font-bold text-gray-900">
          Suppliers
        </h1>

        <div className="flex gap-2">

          <input
            placeholder="Supplier name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className="border px-3 py-2 rounded-lg"
          />

          <button
            onClick={addSupplier}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Supplier
          </button>

        </div>

      </div>

      {/* Search */}

      <div className="relative w-72">

        <Search className="absolute left-3 top-3 text-gray-400" size={18} />

        <input
          type="text"
          placeholder="Search supplier..."
          className="pl-9 pr-4 py-2 border rounded-lg w-full"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>

      {/* Table */}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-gray-50 border-b">

            <tr className="text-sm text-gray-600">

              <th className="px-6 py-4">Supplier Name</th>

              <th className="px-6 py-4 text-right">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredSuppliers.length === 0 ? (

              <tr>
                <td colSpan="2" className="text-center py-6 text-gray-500">
                  No suppliers found
                </td>
              </tr>

            ) : (

              filteredSuppliers.map((supplier) => (

                <tr key={supplier._id} className="border-b hover:bg-gray-50">

                  <td className="px-6 py-4 font-medium text-gray-800">
                    {supplier.name}
                  </td>

                  <td className="px-6 py-4 text-right">

                    <button
                      onClick={()=>deleteSupplier(supplier._id)}
                      className="text-red-600 hover:bg-red-50 p-2 rounded-lg"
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

    </div>
  );
};

export default Suppliers;