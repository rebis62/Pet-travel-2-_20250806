import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface RegistroItem {
  id: number;
  tipo: string;
  data: string;
  descrizione: string;
  dataProssimo?: string;
  veterinario?: string;
  farmaco?: string;
  dosaggio?: string;
  createdAt: string;
}

const RegistroMedico: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Vaccini');
  const [registroItems, setRegistroItems] = useState<RegistroItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    tipo: 'Vaccini',
    data: '',
    descrizione: '',
    dataProssimo: '',
    veterinario: '',
    farmaco: '',
    dosaggio: ''
  });

  const tabs = ['Vaccini', 'Malattie', 'Controlli', 'Cure', 'Visite'];

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('registroMedico') || '[]');
    setRegistroItems(saved);
  }, []);

  const handleSave = () => {
    if (!formData.data || !formData.descrizione) {
      alert('Compila almeno data e descrizione!');
      return;
    }

    const newItem: RegistroItem = {
      id: Date.now(),
      tipo: activeTab,
      data: formData.data,
      descrizione: formData.descrizione,
      dataProssimo: formData.dataProssimo || undefined,
      veterinario: formData.veterinario || undefined,
      farmaco: formData.farmaco || undefined,
      dosaggio: formData.dosaggio || undefined,
      createdAt: new Date().toISOString()
    };

    const updated = [...registroItems, newItem];
    setRegistroItems(updated);
    localStorage.setItem('registroMedico', JSON.stringify(updated));
    
    setFormData({
      tipo: activeTab,
      data: '',
      descrizione: '',
      dataProssimo: '',
      veterinario: '',
      farmaco: '',
      dosaggio: ''
    });
    setShowForm(false);
    alert('Salvato con successo! 🏥');
  };

  const deleteItem = (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questo elemento?')) {
      const updated = registroItems.filter(item => item.id !== id);
      setRegistroItems(updated);
      localStorage.setItem('registroMedico', JSON.stringify(updated));
    }
  };

  const filteredItems = registroItems.filter(item => item.tipo === activeTab);

  const getTabIcon = (tab: string) => {
    const icons: { [key: string]: string } = {
      'Vaccini': '💉',
      'Malattie': '🤒',
      'Controlli': '🔍',
      'Cure': '💊',
      'Visite': '👨‍⚕️'
    };
    return icons[tab] || '🏥';
  };

  const getTabColor = (tab: string) => {
    const colors: { [key: string]: string } = {
      'Vaccini': '#FF6B6B',
      'Malattie': '#4ECDC4',
      'Controlli': '#FFD93D',
      'Cure': '#A78BFA',
      'Visite': '#FF6B6B'
    };
    return colors[tab] || '#FF6B6B';
  };

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">🏥</div>
          <h1 className="text-4xl font-bold text-white mb-4">Registro Medico</h1>
          <p className="text-white/80">Tieni traccia della salute del tuo amico peloso</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all ${
                activeTab === tab
                  ? 'text-white shadow-lg'
                  : 'text-white/70 bg-white/10'
              }`}
              style={{
                backgroundColor: activeTab === tab ? getTabColor(tab) : undefined
              }}
            >
              {getTabIcon(tab)} {tab}
            </motion.button>
          ))}
        </div>

        {/* Add Button */}
        <div className="text-center mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(!showForm)}
            className="px-8 py-4 rounded-2xl font-bold text-white"
            style={{ backgroundColor: getTabColor(activeTab) }}
          >
            ➕ Aggiungi {activeTab.slice(0, -1)}
          </motion.button>
        </div>

        {/* Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-white/10 backdrop-blur-md rounded-3xl p-6 mb-8 border border-white/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">Data *</label>
                <input
                  type="date"
                  value={formData.data}
                  onChange={(e) => setFormData({...formData, data: e.target.value})}
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Descrizione *</label>
                <input
                  type="text"
                  value={formData.descrizione}
                  onChange={(e) => setFormData({...formData, descrizione: e.target.value})}
                  placeholder={`Es: ${activeTab === 'Vaccini' ? 'Vaccino antirabbico' : activeTab === 'Malattie' ? 'Febbre alta' : 'Controllo generale'}`}
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              {activeTab === 'Vaccini' && (
                <div>
                  <label className="block text-white font-semibold mb-2">Prossimo Richiamo</label>
                  <input
                    type="date"
                    value={formData.dataProssimo}
                    onChange={(e) => setFormData({...formData, dataProssimo: e.target.value})}
                    className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60"
                  />
                </div>
              )}

              <div>
                <label className="block text-white font-semibold mb-2">Veterinario</label>
                <input
                  type="text"
                  value={formData.veterinario}
                  onChange={(e) => setFormData({...formData, veterinario: e.target.value})}
                  placeholder="Nome del veterinario"
                  className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              {(activeTab === 'Cure' || activeTab === 'Malattie') && (
                <>
                  <div>
                    <label className="block text-white font-semibold mb-2">Farmaco</label>
                    <input
                      type="text"
                      value={formData.farmaco}
                      onChange={(e) => setFormData({...formData, farmaco: e.target.value})}
                      placeholder="Nome del farmaco"
                      className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Dosaggio</label>
                    <input
                      type="text"
                      value={formData.dosaggio}
                      onChange={(e) => setFormData({...formData, dosaggio: e.target.value})}
                      placeholder="Es: 1 compressa 2 volte al giorno"
                      className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                    />
                  </div>
                </>
              )}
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
                style={{ backgroundColor: getTabColor(activeTab) }}
              >
                💾 Salva
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Items List */}
        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-8xl mb-4">{getTabIcon(activeTab)}</div>
            <h3 className="text-2xl font-bold text-white mb-2">Nessun elemento in {activeTab}</h3>
            <p className="text-white/70">Aggiungi il primo elemento per iniziare!</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl">{getTabIcon(activeTab)}</div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-red-400 hover:text-red-300 text-xl"
                  >
                    🗑️
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{item.descrizione}</h3>
                <p className="text-white/80 mb-2">📅 {new Date(item.data).toLocaleDateString('it-IT')}</p>

                {item.dataProssimo && (
                  <p className="text-white/80 mb-2">🔔 Prossimo: {new Date(item.dataProssimo).toLocaleDateString('it-IT')}</p>
                )}

                {item.veterinario && (
                  <p className="text-white/80 mb-2">👨‍⚕️ {item.veterinario}</p>
                )}

                {item.farmaco && (
                  <p className="text-white/80 mb-2">💊 {item.farmaco}</p>
                )}

                {item.dosaggio && (
                  <p className="text-white/70 text-sm">{item.dosaggio}</p>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistroMedico;