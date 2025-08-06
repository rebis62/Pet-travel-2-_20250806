import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Veterinario {
  nome: string;
  via: string;
  tel: string;
  distanza: string;
  likes: number;
}

interface Struttura {
  nome: string;
  tipo: string;
  servizi: string;
  tel: string;
  isPreferita: boolean;
}

interface Luogo {
  id: number;
  nome: string;
  citta: string;
  coordinate: { lat: number; lng: number };
  descrizione: string;
  createdAt: string;
}

const LuoghiPage: React.FC = () => {
  const [luoghi, setLuoghi] = useState<Luogo[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    citta: '',
    descrizione: ''
  });

  const veterinariMock: Veterinario[] = [
    { nome: "Clinica San Marco", via: "Via Roma 45", tel: "055-123456", distanza: "2.3 km", likes: 24 },
    { nome: "Ambulatorio Veterinario H24", via: "Via Verdi 78", tel: "055-789012", distanza: "3.1 km", likes: 18 },
    { nome: "Centro Veterinario Aurora", via: "Piazza Dante 12", tel: "055-345678", distanza: "4.5 km", likes: 31 },
    { nome: "Pronto Soccorso Animali", via: "Via Garibaldi 90", tel: "055-901234", distanza: "5.2 km", likes: 42 },
    { nome: "Veterinario Dr. Rossi", via: "Corso Italia 34", tel: "055-567890", distanza: "6.8 km", likes: 15 }
  ];

  const struttureMock: Struttura[] = [
    { nome: "Hotel Pet Paradise", tipo: "Hotel 4★", servizi: "Dog sitter, Area giochi, Spa", tel: "055-111222", isPreferita: false },
    { nome: "B&B Zampe Felici", tipo: "B&B", servizi: "Giardino recintato, Menu pet", tel: "055-333444", isPreferita: true },
    { nome: "Ristorante Il Bau", tipo: "Ristorante", servizi: "Menu cani, Area dedicata", tel: "055-555666", isPreferita: false },
    { nome: "Spiaggia BauBeach", tipo: "Spiaggia", servizi: "Ombrelloni pet, Docce", tel: "055-777888", isPreferita: true },
    { nome: "Agriturismo 4 Zampe", tipo: "Agriturismo", servizi: "Percorsi natura, Piscina pet", tel: "055-999000", isPreferita: false }
  ];

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('luoghi') || '[]');
    setLuoghi(saved);
  }, []);

  const handleSave = () => {
    if (!formData.nome || !formData.citta || !formData.descrizione) {
      alert('Compila tutti i campi!');
      return;
    }

    const nuovoLuogo: Luogo = {
      id: Date.now(),
      nome: formData.nome,
      citta: formData.citta,
      coordinate: { lat: 43.7696, lng: 11.2558 }, // Coordinate Firenze
      descrizione: formData.descrizione,
      createdAt: new Date().toISOString()
    };

    const updated = [...luoghi, nuovoLuogo];
    setLuoghi(updated);
    localStorage.setItem('luoghi', JSON.stringify(updated));
    
    setFormData({ nome: '', citta: '', descrizione: '' });
    setShowForm(false);
    alert('Luogo salvato! 📍');
  };

  const deleteLuogo = (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questo luogo?')) {
      const updated = luoghi.filter(l => l.id !== id);
      setLuoghi(updated);
      localStorage.setItem('luoghi', JSON.stringify(updated));
    }
  };

  const [likedVets, setLikedVets] = useState<{ [key: string]: boolean }>({});
  const [preferiteStrutture, setPreferiteStrutture] = useState<{ [key: string]: boolean }>({});

  const toggleLike = (vetName: string) => {
    setLikedVets(prev => ({ ...prev, [vetName]: !prev[vetName] }));
  };

  const togglePreferita = (strutturaName: string) => {
    setPreferiteStrutture(prev => ({ ...prev, [strutturaName]: !prev[strutturaName] }));
  };

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">📍</div>
          <h1 className="text-4xl font-bold text-white mb-4">Luoghi Visitati</h1>
          <p className="text-white/80 mb-6">I tuoi luoghi del cuore con info utili</p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(!showForm)}
            className="px-8 py-4 rounded-2xl font-bold text-white"
            style={{ backgroundColor: '#FFD93D' }}
          >
            ➕ Nuovo Luogo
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
                <label className="block text-white font-semibold mb-2">Nome Luogo *</label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                  placeholder="Es: Duomo di Firenze"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Città *</label>
                <input
                  type="text"
                  value={formData.citta}
                  onChange={(e) => setFormData({...formData, citta: e.target.value})}
                  placeholder="Es: Firenze"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-white font-semibold mb-2">Descrizione *</label>
                <textarea
                  value={formData.descrizione}
                  onChange={(e) => setFormData({...formData, descrizione: e.target.value})}
                  placeholder="Descrivi questo luogo speciale e perché è importante per te e il tuo pet..."
                  rows={4}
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
                style={{ backgroundColor: '#FFD93D' }}
              >
                💾 Salva Luogo
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Luoghi List */}
        {luoghi.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-8xl mb-4">🗺️</div>
            <h3 className="text-2xl font-bold text-white mb-2">Nessun luogo ancora</h3>
            <p className="text-white/70">Inizia ad aggiungere i tuoi luoghi del cuore!</p>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {luoghi.map((luogo, index) => (
              <motion.div
                key={luogo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">{luogo.nome}</h2>
                    <p className="text-white/80 text-lg">📍 {luogo.citta}</p>
                    <p className="text-white/60 text-sm mt-2">
                      📍 Coordinate: Lat: {luogo.coordinate.lat}, Lng: {luogo.coordinate.lng}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteLuogo(luogo.id)}
                    className="text-red-400 hover:text-red-300 text-2xl"
                  >
                    🗑️
                  </button>
                </div>

                {/* Immagine */}
                <div className="mb-6 rounded-2xl overflow-hidden">
                  <img 
                    src={`https://picsum.photos/800/400?random=${luogo.id}`}
                    alt={luogo.nome}
                    className="w-full h-64 object-cover"
                  />
                </div>

                {/* Descrizione */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-3">📝 Descrizione</h3>
                  <p className="text-white/80 leading-relaxed">{luogo.descrizione}</p>
                </div>

                {/* Veterinari */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-4">🏥 Veterinari Nelle Vicinanze</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {veterinariMock.map((vet, vetIndex) => (
                      <div key={vetIndex} className="bg-white/10 rounded-2xl p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-white">{vet.nome}</h4>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => toggleLike(vet.nome)}
                            className={`text-xl ${likedVets[vet.nome] ? 'text-red-400' : 'text-white/40'}`}
                          >
                            ❤️ {vet.likes + (likedVets[vet.nome] ? 1 : 0)}
                          </motion.button>
                        </div>
                        <p className="text-white/80 text-sm mb-1">📍 {vet.via}</p>
                        <p className="text-white/80 text-sm mb-1">📞 {vet.tel}</p>
                        <p className="text-white/60 text-sm">📏 {vet.distanza}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strutture */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">🏨 Strutture Pet-Friendly</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {struttureMock.map((struttura, strIndex) => (
                      <div key={strIndex} className="bg-white/10 rounded-2xl p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-bold text-white">{struttura.nome}</h4>
                            <p className="text-white/70 text-sm">{struttura.tipo}</p>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => togglePreferita(struttura.nome)}
                            className={`text-xl ${
                              preferiteStrutture[struttura.nome] || struttura.isPreferita 
                                ? 'text-yellow-400' 
                                : 'text-white/40'
                            }`}
                          >
                            ⭐
                          </motion.button>
                        </div>
                        <p className="text-white/80 text-sm mb-1">🎯 {struttura.servizi}</p>
                        <p className="text-white/80 text-sm">📞 {struttura.tel}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LuoghiPage;