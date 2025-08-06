import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Menu } from 'lucide-react';

interface MenuLateraleProps {
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/viaggi', label: 'I Miei Viaggi', icon: '✈️' },
  { path: '/nuovo-viaggio', label: 'Nuovo Viaggio', icon: '➕' },
  { path: '/registro-medico', label: 'Registro Medico', icon: '🏥' },
  { path: '/registro-bordo', label: 'Registro di Bordo', icon: '📔' },
  { path: '/amici', label: 'Amici', icon: '👥' },
  { path: '/luoghi', label: 'Luoghi', icon: '📍' },
  { path: '/album', label: 'Crea Album', icon: '📚' },
  { path: '/memoria', label: 'Gestione Memoria', icon: '💾' }
];

const MenuLaterale: React.FC<MenuLateraleProps> = ({ isOpen, onToggle }) => {
  const location = useLocation();

  return (
    <>
      {/* Hamburger Button - Fisso */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 p-3 rounded-full bg-white/20 backdrop-blur-md shadow-lg hover:shadow-xl transition-all"
        style={{ position: 'fixed', top: '16px', left: '16px', zIndex: 999 }}
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </motion.div>
      </motion.button>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      {/* Menu Slide */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 h-full w-80 bg-white/10 backdrop-blur-md z-40 border-r border-white/20"
          >
            <div className="p-8 pt-20">
              {/* Logo */}
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-white mb-2">🐾 PawTravel</h2>
                <p className="text-white/70 text-sm">I tuoi viaggi con il ❤️</p>
              </div>

              {/* Menu Items */}
              <nav className="space-y-2">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={onToggle}
                      className="block"
                    >
                      <motion.div
                        whileHover={{ x: 10, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex items-center space-x-4 p-4 rounded-2xl transition-all ${
                          isActive 
                            ? 'bg-white/20 border border-white/30 shadow-lg' 
                            : 'hover:bg-white/10'
                        }`}
                      >
                        <span className="text-2xl">{item.icon}</span>
                        <span 
                          className={`font-medium ${
                            isActive ? 'text-white' : 'text-white/80'
                          }`}
                        >
                          {item.label}
                        </span>
                        {isActive && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="w-2 h-2 bg-white rounded-full ml-auto"
                          />
                        )}
                      </motion.div>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MenuLaterale;