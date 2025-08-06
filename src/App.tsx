import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import MenuLaterale from './components/MenuLaterale';
import HomePage from './pages/HomePage';
import ViaggioForm from './pages/ViaggioForm';
import ViaggioList from './pages/ViaggioList';
import RegistroMedico from './pages/RegistroMedico';
import RegistroBordo from './pages/RegistroBordo';
import AmiciPage from './pages/AmiciPage';
import LuoghiPage from './pages/LuoghiPage';
import AlbumCreator from './pages/AlbumCreator';
import MemoriaPage from './pages/MemoriaPage';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <Router>
      <div className="min-h-screen" style={{
        background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 50%, #FFD93D 100%)'
      }}>
        <MenuLaterale isOpen={isMenuOpen} onToggle={toggleMenu} />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={`transition-all duration-300 ${isMenuOpen ? 'blur-sm' : ''}`}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/viaggi" element={<ViaggioList />} />
            <Route path="/nuovo-viaggio" element={<ViaggioForm />} />
            <Route path="/registro-medico" element={<RegistroMedico />} />
            <Route path="/registro-bordo" element={<RegistroBordo />} />
            <Route path="/amici" element={<AmiciPage />} />
            <Route path="/luoghi" element={<LuoghiPage />} />
            <Route path="/album" element={<AlbumCreator />} />
            <Route path="/memoria" element={<MemoriaPage />} />
          </Routes>
        </motion.main>
      </div>
    </Router>
  );
}

export default App;