import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  FileText, 
  LogOut,
  X,
  PieChart,
  Truck,
  MessageCircle
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, onClose }) => {

  const { user, logout } = useAuth();

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['admin','staff'] },
    { name: 'Products', path: '/products', icon: Package, roles: ['admin','staff'] },
    { name: 'Suppliers', path: '/suppliers', icon: Truck, roles: ['admin','staff'] },
    { name: 'Stock In', path: '/stock-in', icon: TrendingUp, roles: ['admin','staff'] },
    { name: 'Stock Out', path: '/stock-out', icon: TrendingDown, roles: ['admin','staff'] },
    { name: 'Low Stock', path: '/low-stock', icon: AlertTriangle, roles: ['admin','staff'] },
    { name: 'Reports', path: '/reports', icon: FileText, roles: ['admin'] },
    { name: 'Help', path: '/help', icon: MessageCircle, roles: ['admin','staff'] }
  ];

  const filteredLinks = links.filter(link => link.roles.includes(user?.role));

  const sidebarContent = (

    <div className="flex flex-col h-full bg-white dark:bg-dark-900 border-r border-gray-200 dark:border-dark-700 transition-colors duration-300">

      {/* Header */}

      <div className="flex items-center justify-between p-6">

        <div className="flex items-center gap-3">

          <div className="p-2 bg-brand-600 rounded-lg shadow-lg shadow-brand-500/20">
            <PieChart className="text-white w-6 h-6" />
          </div>

          <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
            Invento
          </span>

        </div>

        <button
          onClick={onClose}
          className="lg:hidden p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg"
        >
          <X size={20} />
        </button>

      </div>

      {/* Navigation */}

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto py-4">

        {filteredLinks.map((link) => (

          <NavLink
            key={link.path}
            to={link.path}
            onClick={() => window.innerWidth < 1024 && onClose()}
            className={({ isActive }) => clsx(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
              isActive
                ? "bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-400 shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800 hover:text-gray-900 dark:hover:text-gray-200"
            )}
          >

            <link.icon size={20} className={clsx("transition-colors")} />

            {link.name}

          </NavLink>

        ))}

      </nav>

      {/* User Section */}

      <div className="p-4 border-t border-gray-200 dark:border-dark-700">

        <div className="flex items-center gap-3 px-4 py-3 mb-2">

          <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center text-brand-700 dark:text-brand-400 font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <div className="flex-1 min-w-0">

            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {user?.name}
            </p>

            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
              {user?.role}
            </p>

          </div>

        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-sm font-medium"
        >
          <LogOut size={18} />
          Sign Out
        </button>

      </div>

    </div>

  );

  return (
    <>

      {/* Desktop Sidebar */}

      <div className="hidden lg:block w-64 fixed inset-y-0 left-0 z-50">
        {sidebarContent}
      </div>

      {/* Mobile Sidebar */}

      <AnimatePresence>

        {isOpen && (
          <>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-gray-900/50 dark:bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />

            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-72 bg-white dark:bg-dark-900 z-50 lg:hidden shadow-2xl"
            >
              {sidebarContent}
            </motion.div>

          </>
        )}

      </AnimatePresence>

    </>
  );
};

export default Sidebar;