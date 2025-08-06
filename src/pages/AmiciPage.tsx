import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Amico {
  id: number;
  nome: string;
  telefono: string;
  email: string;
  nomePet: string;
  tipoPet: string;
  ratingUmani: number;
  ratingAnimali: number;
  note: string;
  createdAt: string;
}

const AmiciPage: React.FC = () => {
  const [amici, setAmici] = useState<Amico[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    telefono: '',
    email: '',
    nomePet: '',
    tipoPet: 'Cane',
    ratingUmani: 0,
    ratingAnimali: 0,
    note: ''
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('amici') || '[]');
    setAmici(saved);
  }, []);

  const handleSave = () => {
    if (!formData.nome || !formData.telefono || !formData.nomePet) {
      alert('Compila almeno nome, telefono e nome pet!');
      return;
    }

    const nuovoAmico: Amico = {
      id: Date.now(),
      nome: formData.nome,
      telefono: formData.telefono,
      email: formData.email,
      nomePet: formData.nomePet,
      tipoPet: formData.tipoPet,
      ratingUmani: formData.ratingUmani,
      ratingAnimali: formData.ratingAnimali,
      note: formData.note,
      createdAt: new Date().toISOString()
    };

    const updated = [...amici, nuovoAmico];
    setAmici(updated);
    localStorage.setItem('amici', JSON.stringify(updated));
    
    setFormData({
      nome: '',
      telefono: '',
      email: '',
      nomePet: '',
      tipoPet: 'Cane',
      ratingUmani: 0,
      ratingAnimali: 0,
      note: ''
    });
    setShowForm(false);
    alert('Amico aggiunto! 👥');
  };

  const deleteAmico = (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questo amico?')) {
      const updated = amici.filter(a => a.id !== id);
      setAmici(updated);
      localStorage.setItem('amici', JSON.stringify(updated));
    }
  };

  const openWhatsApp = (telefono: string) => {
    const cleanPhone = telefono.replace(/\D/g, '');
    window.open(`https://wa.me/39${cleanPhone}`, '_blank');
  };

  const StarRating = ({ rating, onRate, color = '#FFD93D' }: { rating: number; onRate: (rating: number) => void; color?: string }) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onRate(star)}
            className="text-2xl"
            style={{ color: star <= rating ? color : '#ffffff40' }}
          >
            ⭐
          </motion.button>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">👥</div>
          <h1 className="text-4xl font-bold text-white mb-4">I Miei Amici</h1>
          <p className="text-white/80 mb-6">La tua rubrica di amici con animali</p>
          
          <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-2 inline-block mb-6">
            <span className="text-white font-bold">{amici.length}</span>
            <span className="text-white/80 ml-1">Amici Registrati</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(!showForm)}
            className="px-8 py-4 rounded-2xl font-bold text-white"
            style={{ backgroundColor: '#4ECDC4' }}
          >
            ➕ Nuovo Amico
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
                <label className="block text-white font-semibold mb-2">Nome Amico *</label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                  placeholder="Es: Marco Rossi"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Telefono *</label>
                <input
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                  placeholder="Es: 3331234567"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="marco@email.com"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Nome Pet *</label>
                <input
                  type="text"
                  value={formData.nomePet}
                  onChange={(e) => setFormData({...formData, nomePet: e.target.value})}
                  placeholder="Es: Luna"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Tipo Pet</label>
                <select
                  value={formData.tipoPet}
                  onChange={(e) => setFormData({...formData, tipoPet: e.target.value})}
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60"
                >
                  <option value="Cane">🐕 Cane</option>
                  <option value="Gatto">🐱 Gatto</option>
                  <option value="Altro">🐾 Altro</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Simpatia Umani</label>
                <StarRating 
                  rating={formData.ratingUmani} 
                  onRate={(rating) => setFormData({...formData, ratingUmani: rating})}
                  color="#FF6B6B"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Simpatia Animali</label>
                <StarRating 
                  rating={formData.ratingAnimali} 
                  onRate={(rating) => setFormData({...formData, ratingAnimali: rating})}
                  color="#4ECDC4"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-white font-semibold mb-2">Note</label>
                <textarea
                  value={formData.note}
                  onChange={(e) => setFormData({...formData, note: e.target.value})}
                  placeholder="Note personali su questo amico..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60 resize-none"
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
                style={{ backgroundColor: '#4ECDC4' }}
              >
                💾 Salva Amico
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Amici List */}
        {amici.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-8xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold text-white mb-2">Nessun amico ancora</h3>
            <p className="text-white/70">Inizia ad aggiungere i tuoi amici con animali!</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amici.map((amico, index) => (
              <motion.div
                key={amico.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl">
                    {amico.tipoPet === 'Cane' ? '🐕' : amico.tipoPet === 'Gatto' ? '🐱' : '🐾'}
                  </div>
                  <button
                    onClick={() => deleteAmico(amico.id)}
                    className="text-red-400 hover:text-red-300 text-xl"
                  >
                    🗑️
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{amico.nome}</h3>
                <p className="text-white/80 mb-3">🐾 {amico.nomePet}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70 text-sm">Simpatia Umani:</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="text-sm" style={{ color: star <= amico.ratingUmani ? '#FF6B6B' : '#ffffff40' }}>
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70 text-sm">Simpatia Animali:</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="text-sm" style={{ color: star <= amico.ratingAnimali ? '#4ECDC4' : '#ffffff40' }}>
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {amico.note && (
                  <p className="text-white/70 text-sm mb-4 line-clamp-2">{amico.note}</p>
                )}

                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openWhatsApp(amico.telefono)}
                    className="flex-1 py-2 px-3 rounded-xl text-white font-semibold text-sm"
                    style={{ backgroundColor: '#25D366' }}
                  >
                    💬 WhatsApp
                  </motion.button>
                  {amico.email && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.open(`mailto:${amico.email}`)}
                      className="flex-1 py-2 px-3 rounded-xl text-white font-semibold text-sm"
                      style={{ backgroundColor: '#A78BFA' }}
                    >
                      ✉️ Email
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AmiciPage;