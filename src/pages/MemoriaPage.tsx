import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MemoriaPage: React.FC = () => {
  const [storageData, setStorageData] = useState({
    usedSpace: 0,
    totalItems: 0,
    viaggi: 0,
    ricordi: 0,
    amici: 0,
    luoghi: 0,
    registroMedico: 0
  });

  useEffect(() => {
    calculateStorageUsage();
  }, []);

  const calculateStorageUsage = () => {
    const viaggi = JSON.parse(localStorage.getItem('viaggi') || '[]');
    const ricordi = JSON.parse(localStorage.getItem('momentiBordo') || '[]');
    const amici = JSON.parse(localStorage.getItem('amici') || '[]');
    const luoghi = JSON.parse(localStorage.getItem('luoghi') || '[]');
    const registroMedico = JSON.parse(localStorage.getItem('registroMedico') || '[]');

    const totalData = JSON.stringify({
      viaggi,
      ricordi,
      amici,
      luoghi,
      registroMedico
    });

    const usedBytes = new Blob([totalData]).size;
    const usedKB = Math.round(usedBytes / 1024 * 100) / 100;

    setStorageData({
      usedSpace: usedKB,
      totalItems: viaggi.length + ricordi.length + amici.length + luoghi.length + registroMedico.length,
      viaggi: viaggi.length,
      ricordi: ricordi.length,
      amici: amici.length,
      luoghi: luoghi.length,
      registroMedico: registroMedico.length
    });
  };

  const exportData = () => {
    const allData = {
      viaggi: JSON.parse(localStorage.getItem('viaggi') || '[]'),
      momentiBordo: JSON.parse(localStorage.getItem('momentiBordo') || '[]'),
      amici: JSON.parse(localStorage.getItem('amici') || '[]'),
      luoghi: JSON.parse(localStorage.getItem('luoghi') || '[]'),
      registroMedico: JSON.parse(localStorage.getItem('registroMedico') || '[]'),
      exportDate: new Date().toISOString()
    };

    const dataStr = JSON.stringify(allData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `pawtravel-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    alert('Backup esportato con successo! 💾');
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        
        if (confirm('Sei sicuro di voler importare questi dati? I dati attuali verranno sovrascritti!')) {
          Object.keys(data).forEach(key => {
            if (key !== 'exportDate') {
              localStorage.setItem(key, JSON.stringify(data[key]));
            }
          });
          
          calculateStorageUsage();
          alert('Dati importati con successo! 📥');
          window.location.reload();
        }
      } catch (error) {
        alert('Errore nel file di backup! ❌');
      }
    };
    reader.readAsText(file);
  };

  const clearAllData = () => {
    if (confirm('ATTENZIONE: Questa azione eliminerà TUTTI i tuoi dati! Sei sicuro?')) {
      if (confirm('Ultima conferma: tutti i viaggi, ricordi, amici e dati medici verranno eliminati definitivamente!')) {
        localStorage.removeItem('viaggi');
        localStorage.removeItem('momentiBordo');
        localStorage.removeItem('amici');
        localStorage.removeItem('luoghi');
        localStorage.removeItem('registroMedico');
        
        calculateStorageUsage();
        alert('Tutti i dati sono stati eliminati! 🗑️');
        window.location.reload();
      }
    }
  };

  const storageItems = [
    { name: 'Viaggi', count: storageData.viaggi, color: '#FF6B6B', icon: '✈️' },
    { name: 'Ricordi', count: storageData.ricordi, color: '#4ECDC4', icon: '📔' },
    { name: 'Amici', count: storageData.amici, color: '#FFD93D', icon: '👥' },
    { name: 'Luoghi', count: storageData.luoghi, color: '#A78BFA', icon: '📍' },
    { name: 'Registro Medico', count: storageData.registroMedico, color: '#FF6B6B', icon: '🏥' }
  ];

  const cloudServices = [
    { name: 'Google Drive', url: 'https://drive.google.com', icon: '☁️', color: '#4285F4' },
    { name: 'iCloud', url: 'https://icloud.com', icon: '☁️', color: '#007AFF' },
    { name: 'Dropbox', url: 'https://dropbox.com', icon: '📦', color: '#0061FF' },
    { name: 'OneDrive', url: 'https://onedrive.live.com', icon: '☁️', color: '#0078D4' }
  ];

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">💾</div>
          <h1 className="text-4xl font-bold text-white mb-4">Gestione Memoria</h1>
          <p className="text-white/80">Monitora e gestisci i tuoi dati PawTravel</p>
        </motion.div>

        {/* Storage Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8 border border-white/20"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">📊 Utilizzo Memoria</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">{storageData.usedSpace} KB</div>
              <div className="text-white/80">Spazio Utilizzato</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">{storageData.totalItems}</div>
              <div className="text-white/80">Elementi Totali</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">∞</div>
              <div className="text-white/80">Spazio Disponibile</div>
            </div>
          </div>

          {/* Storage Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {storageItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4 rounded-2xl"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-2xl font-bold text-white mb-1">{item.count}</div>
                <div className="text-white/80 text-sm">{item.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Backup & Export */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8 border border-white/20"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">💾 Backup e Ripristino</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={exportData}
              className="p-6 rounded-2xl font-bold text-white text-center"
              style={{ backgroundColor: '#4ECDC4' }}
            >
              <div className="text-4xl mb-2">📤</div>
              <div>Esporta Backup</div>
              <div className="text-sm opacity-80 mt-1">Salva tutti i dati</div>
            </motion.button>

            <motion.label
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl font-bold text-white text-center cursor-pointer block"
              style={{ backgroundColor: '#FFD93D' }}
            >
              <div className="text-4xl mb-2">📥</div>
              <div>Importa Backup</div>
              <div className="text-sm opacity-80 mt-1">Ripristina dati</div>
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="hidden"
              />
            </motion.label>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearAllData}
              className="p-6 rounded-2xl font-bold text-white text-center"
              style={{ backgroundColor: '#FF6B6B' }}
            >
              <div className="text-4xl mb-2">🗑️</div>
              <div>Elimina Tutto</div>
              <div className="text-sm opacity-80 mt-1">Cancella dati</div>
            </motion.button>
          </div>
        </motion.div>

        {/* Cloud Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">☁️ Servizi Cloud</h2>
          <p className="text-white/80 text-center mb-8">
            Salva i tuoi backup sui servizi cloud per maggiore sicurezza
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cloudServices.map((service, index) => (
              <motion.button
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(service.url, '_blank')}
                className="p-6 rounded-2xl font-bold text-white text-center"
                style={{ backgroundColor: `${service.color}40` }}
              >
                <div className="text-4xl mb-2">{service.icon}</div>
                <div>{service.name}</div>
                <div className="text-sm opacity-80 mt-1">Apri servizio</div>
              </motion.button>
            ))}
          </div>

          <div className="mt-8 p-4 bg-white/10 rounded-2xl">
            <h3 className="font-bold text-white mb-2">📋 Istruzioni Backup Cloud:</h3>
            <ol className="text-white/80 text-sm space-y-1">
              <li>1. Esporta il backup usando il pulsante sopra</li>
              <li>2. Clicca su uno dei servizi cloud</li>
              <li>3. Carica il file .json nel tuo account cloud</li>
              <li>4. I tuoi dati saranno al sicuro nel cloud!</li>
            </ol>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MemoriaPage;