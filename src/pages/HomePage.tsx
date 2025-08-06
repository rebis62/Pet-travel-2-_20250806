import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const HomePage: React.FC = () => {
  const [stats, setStats] = useState({
    viaggi: 0,
    ricordi: 0,
    amici: 0,
    luoghi: 0
  });

  useEffect(() => {
    const viaggi = JSON.parse(localStorage.getItem('viaggi') || '[]');
    const ricordi = JSON.parse(localStorage.getItem('momentiBordo') || '[]');
    const amici = JSON.parse(localStorage.getItem('amici') || '[]');
    const luoghi = JSON.parse(localStorage.getItem('luoghi') || '[]');

    setStats({
      viaggi: viaggi.length,
      ricordi: ricordi.length,
      amici: amici.length,
      luoghi: luoghi.length
    });
  }, []);

  const cards = [
    {
      title: 'I Miei Viaggi',
      icon: '✈️',
      path: '/viaggi',
      color: '#FF6B6B',
      count: stats.viaggi
    },
    {
      title: 'Nuovo Viaggio',
      icon: '➕',
      path: '/nuovo-viaggio',
      color: '#4ECDC4',
      count: null
    },
    {
      title: 'Registro Medico',
      icon: '🏥',
      path: '/registro-medico',
      color: '#FFD93D',
      count: null
    },
    {
      title: 'Registro di Bordo',
      icon: '📔',
      path: '/registro-bordo',
      color: '#A78BFA',
      count: stats.ricordi
    },
    {
      title: 'I Miei Amici',
      icon: '👥',
      path: '/amici',
      color: '#FF6B6B',
      count: stats.amici
    },
    {
      title: 'Luoghi Visitati',
      icon: '📍',
      path: '/luoghi',
      color: '#4ECDC4',
      count: stats.luoghi
    },
    {
      title: 'Crea Album',
      icon: '📚',
      path: '/album',
      color: '#FFD93D',
      count: null
    },
    {
      title: 'Gestione Memoria',
      icon: '💾',
      path: '/memoria',
      color: '#A78BFA',
      count: null
    }
  ];

  return (
    <div className="min-h-screen pt-20 px-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <motion.div
          animate={{ 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-8xl mb-4"
        >
          🐕‍🦺
        </motion.div>
        
        <h1 className="text-6xl font-bold text-white mb-4">
          Paw<span style={{ color: '#FF6B6B' }}>Travel</span>
        </h1>
        
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Crea ricordi indimenticabili con i tuoi amici a quattro zampe! 🐾
        </p>

        <div className="flex justify-center space-x-8 text-center">
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
            <div className="text-3xl font-bold text-white">{stats.viaggi}</div>
            <div className="text-white/80">Viaggi</div>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
            <div className="text-3xl font-bold text-white">{stats.ricordi}</div>
            <div className="text-white/80">Ricordi</div>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
            <div className="text-3xl font-bold text-white">{stats.amici}</div>
            <div className="text-white/80">Amici</div>
          </div>
        </div>
      </motion.div>

      {/* Cards Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              boxShadow: `0 20px 40px ${card.color}40`
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to={card.path} className="block h-full">
              <div 
                className="p-6 rounded-3xl backdrop-blur-md border border-white/20 h-full flex flex-col justify-between transition-all duration-300"
                style={{
                  background: `linear-gradient(145deg, ${card.color}20, ${card.color}10)`,
                  transform: 'perspective(1000px)'
                }}
              >
                <div>
                  <div className="text-5xl mb-4">{card.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {card.title}
                  </h3>
                </div>
                
                {card.count !== null && (
                  <div className="text-right">
                    <span className="text-2xl font-bold text-white">
                      {card.count}
                    </span>
                  </div>
                )}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;