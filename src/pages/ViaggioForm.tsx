import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ViaggioForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    nomePet: '',
    tipoPet: 'Cane',
    destinazione: '',
    dataInizio: '',
    dataFine: '',
    descrizione: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveViaggio = () => {
    if (!formData.nome || !formData.nomePet || !formData.destinazione || !formData.dataInizio || !formData.dataFine) {
      alert('Compila tutti i campi obbligatori!');
      return;
    }

    const viaggi = JSON.parse(localStorage.getItem('viaggi') || '[]');
    const nuovoViaggio = {
      id: Date.now(),
      nome: formData.nome,
      nomePet: formData.nomePet,
      tipoPet: formData.tipoPet,
      destinazione: formData.destinazione,
      dataInizio: formData.dataInizio,
      dataFine: formData.dataFine,
      descrizione: formData.descrizione,
      ricordi: [],
      luoghi: [],
      createdAt: new Date().toISOString()
    };
    
    viaggi.push(nuovoViaggio);
    localStorage.setItem('viaggi', JSON.stringify(viaggi));
    
    alert('Viaggio salvato con successo! 🎉');
    navigate('/viaggi');
  };

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✈️</div>
            <h1 className="text-4xl font-bold text-white mb-2">Nuovo Viaggio</h1>
            <p className="text-white/80">Crea un nuovo viaggio con il tuo amico peloso!</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-white font-semibold mb-2">Nome Viaggio *</label>
              <input
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Es: Weekend in Toscana"
                className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">Nome Pet *</label>
                <input
                  type="text"
                  name="nomePet"
                  value={formData.nomePet}
                  onChange={handleChange}
                  placeholder="Es: Buddy"
                  className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Tipo Pet</label>
                <select
                  name="tipoPet"
                  value={formData.tipoPet}
                  onChange={handleChange}
                  className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60"
                >
                  <option value="Cane">🐕 Cane</option>
                  <option value="Gatto">🐱 Gatto</option>
                  <option value="Altro">🐾 Altro</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Destinazione *</label>
              <input
                type="text"
                name="destinazione"
                value={formData.destinazione}
                onChange={handleChange}
                placeholder="Es: Firenze, Toscana"
                className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">Data Inizio *</label>
                <input
                  type="date"
                  name="dataInizio"
                  value={formData.dataInizio}
                  onChange={handleChange}
                  className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Data Fine *</label>
                <input
                  type="date"
                  name="dataFine"
                  value={formData.dataFine}
                  onChange={handleChange}
                  className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Descrizione</label>
              <textarea
                name="descrizione"
                value={formData.descrizione}
                onChange={handleChange}
                placeholder="Racconta qualcosa di speciale su questo viaggio..."
                rows={4}
                className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60 resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSaveViaggio}
              className="w-full py-4 rounded-2xl font-bold text-white text-lg transition-all"
              style={{ backgroundColor: '#FF6B6B' }}
            >
              💾 Salva Viaggio
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ViaggioForm;