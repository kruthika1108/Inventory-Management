import React, { useState, useEffect } from 'react';
import { ArrowUpCircle, ArrowDownCircle, History } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

import stockService from '../services/stockService';
import StockModal from '../components/stock/StockModal';

const StockPages = ({ type }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setModalOpen] = useState(true);
  
  const fetchHistory = async () => {
    try {
      setLoading(true);
      const data = await stockService.getHistory();
      setHistory(data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load stock history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const filteredHistory = type === 'HISTORY' 
    ? history 
    : history.filter(h => h.type === type);

  return (
    <div className="space-y-6">
        <div className="bg-white dark:bg-dark-800 rounded-xl border border-gray-200 dark:border-dark-700 shadow-sm overflow-hidden transition-colors">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-dark-700 flex justify-between items-center bg-gray-50 dark:bg-dark-900">
                <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <History size={18} />
                    Recent Stock Movements
                </h3>
            </div>
            <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                <tr className="bg-gray-50 dark:bg-dark-900 border-b border-gray-200 dark:border-dark-700 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold tracking-wider">
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Quantity</th>
                    <th className="px-6 py-4">Reason</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-700">
                {loading ? (
                    <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      <div className="flex justify-center items-center gap-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-600"></div>
                        Loading history...
                      </div>
                    </td>
                    </tr>
                ) : filteredHistory.length === 0 ? (
                    <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">No stock history found.</td>
                    </tr>
                ) : (
                    filteredHistory.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                            {new Date(item.createdAt).toLocaleDateString()} {new Date(item.createdAt).toLocaleTimeString()}
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">
                            {item.product?.name || 'Unknown Product'}
                        </td>
                        <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                            item.type === 'IN' ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                        }`}>
                            {item.type === 'IN' ? <ArrowUpCircle size={14} /> : <ArrowDownCircle size={14} />}
                            {item.type}
                        </span>
                        </td>
                        <td className="px-6 py-4 font-mono font-medium text-gray-900 dark:text-gray-100">
                            {item.quantity}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                            {item.description || item.reason || '-'}
                        </td>
                    </tr>
                    ))
                )}
                </tbody>
            </table>
            </div>
        </div>
    </div>
  );
};

export default StockPages;
