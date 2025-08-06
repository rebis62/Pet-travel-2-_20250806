import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface Viaggio {
  id: number;
  nome: string;
  nomePet: string;
  tipoPet: string;
  destinazione: string;
  dataInizio: string;
  dataFine: string;
  descrizione: string;
  createdAt: string;
}

const ViaggioList: React.FC = () => {
  const [viaggi, setViaggi] = useState<Viaggio[]>([]);

  useEffect(() => {
    const savedViaggi = JSON.parse(localStorage.getItem('viaggi') || '[]');
    setViaggi(savedViaggi);
  }, []);

  const deleteViaggio = (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questo viaggio?')) {
      const updatedViaggi = viaggi.filter(v => v.id !== id);
      setViaggi(updatedViaggi);
      localStorage.setItem('viaggi', JSON.stringify(updatedViaggi));
    }
  };

  const calculateDays = (dataInizio: string, dataFine: string) => {
    const start = new Date(dataInizio);
    const end = new Date(dataFine);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const getProgressPercentage = (dataInizio: string, dataFine: string) => {
    const start = new Date(dataInizio);
    const end = new Date(dataFine);
    const now = new Date();
    
    if (now < start) return 0;
    if (now > end) return 100;
    
    const totalTime = end.getTime() - start.getTime();
    const elapsedTime = now.getTime() - start.getTime();
    return Math.round((elapsedTime / totalTime) * 100);
  };

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">✈️</div>
          <h1 className="text-4xl font-bold text-white mb-4">I Miei Viaggi</h1>
          <p className="text-white/80 mb-6">Tutti i tuoi viaggi con i tuoi amici pelosi</p>
          
          <Link to="/nuovo-viaggio">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl font-bold text-white text-lg"
              style={{ backgroundColor: '#4ECDC4' }}
            >
              ➕ Nuovo Viaggio
            </motion.button>
          </Link>
        </motion.div>

        {viaggi.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-8xl mb-4">🎒</div>
            <h3 className="text-2xl font-bold text-white mb-2">Nessun viaggio ancora</h3>
            <p className="text-white/70">Crea il tuo primo viaggio con il tuo amico peloso!</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {viaggi.map((viaggio, index) => {
              const giorni = calculateDays(viaggio.dataInizio, viaggio.dataFine);
              const progress = getProgressPercentage(viaggio.dataInizio, viaggio.dataFine);
              
              return (
                <motion.div
                  key={viaggio.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-4xl">
                      {viaggio.tipoPet === 'Cane' ? '🐕' : viaggio.tipoPet === 'Gatto' ? '🐱' : '🐾'}
                    </div>
                    <button
                      onClick={() => deleteViaggio(viaggio.id)}
                      className="text-red-400 hover:text-red-300 text-xl"
                    >
                      🗑️
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{viaggio.nome}</h3>
                  <p className="text-white/80 mb-1">📍 {viaggio.destinazione}</p>
                  <p className="text-white/80 mb-4">🐾 {viaggio.nomePet}</p>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-white/70 mb-1">
                      <span>📅 {new Date(viaggio.dataInizio).toLocaleDateString('it-IT')}</span>
                      <span>📅 {new Date(viaggio.dataFine).toLocaleDateString('it-IT')}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${progress}%`,
                          backgroundColor: progress === 100 ? '#4ECDC4' : '#FF6B6B'
                        }}
                      />
                    </div>
                    <p className="text-xs text-white/60 mt-1">
                      {progress === 100 ? 'Completato' : progress === 0 ? 'In programma' : 'In corso'} • {giorni} giorni
                    </p>
                  </div>

                  {viaggio.descrizione && (
                    <p className="text-white/70 text-sm mb-4 line-clamp-2">
                      {viaggio.descrizione}
                    </p>
                  )}

                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 px-4 rounded-xl text-white font-semibold"
                      style={{ backgroundColor: '#A78BFA' }}
                    >
                      📝 Dettagli
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 px-4 rounded-xl text-white font-semibold"
                      style={{ backgroundColor: '#FFD93D' }}
                    >
                      📸 Ricordi
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViaggioList;