import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Momento {
  id: number;
  titolo: string;
  descrizione: string;
  data: string;
  foto: string[];
  isSelected: boolean;
  createdAt: string;
}

const RegistroBordo: React.FC = () => {
  const [momenti, setMomenti] = useState<Momento[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    titolo: '',
    descrizione: '',
    data: '',
    foto: ''
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('momentiBordo') || '[]');
    setMomenti(saved);
  }, []);

  const handleSave = () => {
    if (!formData.titolo || !formData.descrizione || !formData.data) {
      alert('Compila tutti i campi obbligatori!');
      return;
    }

    const nuovoMomento: Momento = {
      id: Date.now(),
      titolo: formData.titolo,
      descrizione: formData.descrizione,
      data: formData.data,
      foto: formData.foto ? [formData.foto] : [],
      isSelected: false,
      createdAt: new Date().toISOString()
    };

    const updated = [...momenti, nuovoMomento];
    setMomenti(updated);
    localStorage.setItem('momentiBordo', JSON.stringify(updated));
    
    setFormData({ titolo: '', descrizione: '', data: '', foto: '' });
    setShowForm(false);
    alert('Momento salvato! 📔');
  };

  const deleteMomento = (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questo momento?')) {
      const updated = momenti.filter(m => m.id !== id);
      setMomenti(updated);
      localStorage.setItem('momentiBordo', JSON.stringify(updated));
    }
  };

  const toggleSelection = (id: number) => {
    const updated = momenti.map(m => 
      m.id === id ? { ...m, isSelected: !m.isSelected } : m
    );
    setMomenti(updated);
    localStorage.setItem('momentiBordo', JSON.stringify(updated));
  };

  const selectedCount = momenti.filter(m => m.isSelected).length;

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">📔</div>
          <h1 className="text-4xl font-bold text-white mb-4">Registro di Bordo</h1>
          <p className="text-white/80 mb-4">Tutti i momenti speciali dei tuoi viaggi</p>
          
          <div className="flex justify-center items-center space-x-4 mb-6">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-2">
              <span className="text-white font-bold">{momenti.length}</span>
              <span className="text-white/80 ml-1">Momenti Totali</span>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-2">
              <span className="text-white font-bold">{selectedCount}</span>
              <span className="text-white/80 ml-1">Selezionati per Album</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(!showForm)}
            className="px-8 py-4 rounded-2xl font-bold text-white"
            style={{ backgroundColor: '#A78BFA' }}
          >
            ➕ Nuovo Momento
          </motion.button>
        </motion.div>

        {/* Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-white/10 backdrop-blur-md rounded-3xl p-6 mb-8 border border-white/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">Titolo *</label>
                <input
                  type="text"
                  value={formData.titolo}
                  onChange={(e) => setFormData({...formData, titolo: e.target.value})}
                  placeholder="Es: Prima passeggiata in spiaggia"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Data *</label>
                <input
                  type="date"
                  value={formData.data}
                  onChange={(e) => setFormData({...formData, data: e.target.value})}
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-white font-semibold mb-2">Descrizione *</label>
                <textarea
                  value={formData.descrizione}
                  onChange={(e) => setFormData({...formData, descrizione: e.target.value})}
                  placeholder="Racconta questo momento speciale..."
                  rows={4}
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60 resize-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-white font-semibold mb-2">URL Foto (opzionale)</label>
                <input
                  type="url"
                  value={formData.foto}
                  onChange={(e) => setFormData({...formData, foto: e.target.value})}
                  placeholder="https://esempio.com/foto.jpg"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowForm(false)}
                className="px-6 py-3 rounded-xl bg-white/20 text-white font-semibold"
              >
                Annulla
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="px-6 py-3 rounded-xl text-white font-semibold"
                style={{ backgroundColor: '#A78BFA' }}
              >
                💾 Salva Momento
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Momenti List */}
        {momenti.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-8xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-white mb-2">Nessun momento ancora</h3>
            <p className="text-white/70">Inizia a documentare i tuoi ricordi speciali!</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {momenti.map((momento, index) => (
              <motion.div
                key={momento.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`backdrop-blur-md rounded-3xl p-6 border transition-all ${
                  momento.isSelected 
                    ? 'bg-green-500/20 border-green-400/50' 
                    : 'bg-white/10 border-white/20'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleSelection(momento.id)}
                    className={`text-2xl ${momento.isSelected ? 'text-green-400' : 'text-white/50'}`}
                  >
                    {momento.isSelected ? '☑️' : '☐'}
                  </motion.button>
                  <button
                    onClick={() => deleteMomento(momento.id)}
                    className="text-red-400 hover:text-red-300 text-xl"
                  >
                    🗑️
                  </button>
                </div>

                {momento.foto.length > 0 && (
                  <div className="mb-4 rounded-2xl overflow-hidden">
                    <img 
                      src={momento.foto[0]} 
                      alt={momento.titolo}
                      className="w-full h-32 object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                )}

                <h3 className="text-lg font-bold text-white mb-2">{momento.titolo}</h3>
                <p className="text-white/80 mb-2">📅 {new Date(momento.data).toLocaleDateString('it-IT')}</p>
                <p className="text-white/70 text-sm line-clamp-3">{momento.descrizione}</p>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs text-white/50">
                    {new Date(momento.createdAt).toLocaleDateString('it-IT')}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-3 py-1 rounded-lg bg-white/20 text-white text-sm font-semibold"
                  >
                    ✏️ Modifica
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistroBordo;