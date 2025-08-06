import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';

interface Momento {
  id: number;
  titolo: string;
  descrizione: string;
  data: string;
  foto: string[];
  isSelected: boolean;
}

const AlbumCreator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [momenti, setMomenti] = useState<Momento[]>([]);
  const [selectedMomenti, setSelectedMomenti] = useState<Momento[]>([]);
  const [template, setTemplate] = useState('classico');
  const [albumData, setAlbumData] = useState({
    titolo: '',
    dedica: '',
    musica: 'Soft Piano Melody'
  });

  const templates = [
    { id: 'classico', nome: 'Classico', colore: '#FF6B6B', descrizione: 'Layout tradizionale con bordi eleganti' },
    { id: 'moderno', nome: 'Moderno', colore: '#4ECDC4', descrizione: 'Design minimalista e pulito' },
    { id: 'minimalista', nome: 'Minimalista', colore: '#A78BFA', descrizione: 'Stile essenziale e raffinato' }
  ];

  const musiche = [
    'Soft Piano Melody',
    'Upbeat Adventure Theme',
    'Relaxing Nature Sounds'
  ];

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('momentiBordo') || '[]');
    setMomenti(saved);
  }, []);

  const toggleMomentoSelection = (id: number) => {
    const updated = momenti.map(m => 
      m.id === id ? { ...m, isSelected: !m.isSelected } : m
    );
    setMomenti(updated);
    setSelectedMomenti(updated.filter(m => m.isSelected));
  };

  const generatePDF = () => {
    if (selectedMomenti.length === 0) {
      alert('Seleziona almeno un momento!');
      return;
    }

    const doc = new jsPDF();
    
    // Copertina
    doc.setFontSize(24);
    doc.text(albumData.titolo || 'Album dei Ricordi', 20, 30);
    doc.setFontSize(12);
    doc.text(`Template: ${templates.find(t => t.id === template)?.nome}`, 20, 50);
    doc.text(`Musica: ${albumData.musica}`, 20, 60);
    
    if (albumData.dedica) {
      doc.text('Dedica:', 20, 80);
      doc.text(albumData.dedica, 20, 90);
    }

    // Momenti
    selectedMomenti.forEach((momento, index) => {
      doc.addPage();
      doc.setFontSize(18);
      doc.text(momento.titolo, 20, 30);
      doc.setFontSize(12);
      doc.text(`Data: ${new Date(momento.data).toLocaleDateString('it-IT')}`, 20, 50);
      doc.text(momento.descrizione, 20, 70, { maxWidth: 170 });
    });

    doc.save(`album-ricordi-${Date.now()}.pdf`);
    alert('Album PDF generato con successo! 📚');
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Step 1: Seleziona Momenti</h2>
            <p className="text-white/80 mb-6">Scegli i momenti da includere nel tuo album</p>
            
            {momenti.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-8xl mb-4">📝</div>
                <h3 className="text-xl font-bold text-white mb-2">Nessun momento disponibile</h3>
                <p className="text-white/70">Vai al Registro di Bordo per aggiungere momenti!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {momenti.map((momento) => (
                  <motion.div
                    key={momento.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      momento.isSelected 
                        ? 'bg-green-500/20 border-green-400' 
                        : 'bg-white/10 border-white/20'
                    }`}
                    onClick={() => toggleMomentoSelection(momento.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`text-2xl ${momento.isSelected ? 'text-green-400' : 'text-white/50'}`}>
                        {momento.isSelected ? '☑️' : '☐'}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-white mb-1">{momento.titolo}</h3>
                        <p className="text-white/80 text-sm mb-2">
                          📅 {new Date(momento.data).toLocaleDateString('it-IT')}
                        </p>
                        <p className="text-white/70 text-sm line-clamp-2">{momento.descrizione}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            <div className="text-center">
              <p className="text-white/80 mb-4">
                {selectedMomenti.length} momenti selezionati
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep(2)}
                disabled={selectedMomenti.length === 0}
                className="px-8 py-4 rounded-2xl font-bold text-white disabled:opacity-50"
                style={{ backgroundColor: '#FF6B6B' }}
              >
                Continua →
              </motion.button>
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Step 2: Scegli Template</h2>
            <p className="text-white/80 mb-6">Seleziona lo stile del tuo album</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {templates.map((temp) => (
                <motion.div
                  key={temp.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setTemplate(temp.id)}
                  className={`p-6 rounded-3xl cursor-pointer transition-all ${
                    template === temp.id 
                      ? 'ring-4 ring-white/50' 
                      : ''
                  }`}
                  style={{ backgroundColor: `${temp.colore}40` }}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-4">📖</div>
                    <h3 className="text-xl font-bold text-white mb-2">{temp.nome}</h3>
                    <p className="text-white/80 text-sm">{temp.descrizione}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep(1)}
                className="px-6 py-3 rounded-xl bg-white/20 text-white font-semibold"
              >
                ← Indietro
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep(3)}
                className="px-8 py-4 rounded-2xl font-bold text-white"
                style={{ backgroundColor: '#4ECDC4' }}
              >
                Continua →
              </motion.button>
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Step 3: Personalizza Album</h2>
            <p className="text-white/80 mb-6">Aggiungi titolo, dedica e musica</p>
            
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-white font-semibold mb-2">Titolo Album</label>
                <input
                  type="text"
                  value={albumData.titolo}
                  onChange={(e) => setAlbumData({...albumData, titolo: e.target.value})}
                  placeholder="Es: Le nostre avventure insieme"
                  className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Dedica Speciale</label>
                <textarea
                  value={albumData.dedica}
                  onChange={(e) => setAlbumData({...albumData, dedica: e.target.value})}
                  placeholder="Scrivi una dedica per questo album..."
                  rows={4}
                  className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60 resize-none"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Musica di Sottofondo</label>
                <select
                  value={albumData.musica}
                  onChange={(e) => setAlbumData({...albumData, musica: e.target.value})}
                  className="w-full p-4 rounded-2xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white/60"
                >
                  {musiche.map((musica) => (
                    <option key={musica} value={musica}>{musica}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-xl bg-white/20 text-white font-semibold"
              >
                ← Indietro
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep(4)}
                className="px-8 py-4 rounded-2xl font-bold text-white"
                style={{ backgroundColor: '#FFD93D' }}
              >
                Anteprima →
              </motion.button>
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Step 4: Anteprima Album</h2>
            <p className="text-white/80 mb-6">Ecco come apparirà il tuo album</p>
            
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-white mb-2">{albumData.titolo || 'Album dei Ricordi'}</h3>
                <p className="text-white/80">Template: {templates.find(t => t.id === template)?.nome}</p>
                <p className="text-white/80">🎵 {albumData.musica}</p>
              </div>

              {albumData.dedica && (
                <div className="mb-8 p-4 bg-white/10 rounded-2xl">
                  <h4 className="font-bold text-white mb-2">💝 Dedica</h4>
                  <p className="text-white/80 italic">{albumData.dedica}</p>
                </div>
              )}

              <div className="space-y-4">
                <h4 className="font-bold text-white">📸 Momenti Inclusi ({selectedMomenti.length})</h4>
                {selectedMomenti.map((momento, index) => (
                  <div key={momento.id} className="p-4 bg-white/10 rounded-2xl">
                    <h5 className="font-bold text-white">{index + 1}. {momento.titolo}</h5>
                    <p className="text-white/70 text-sm">📅 {new Date(momento.data).toLocaleDateString('it-IT')}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep(3)}
                className="px-6 py-3 rounded-xl bg-white/20 text-white font-semibold"
              >
                ← Modifica
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={generatePDF}
                className="px-8 py-4 rounded-2xl font-bold text-white"
                style={{ backgroundColor: '#A78BFA' }}
              >
                📄 Genera PDF
              </motion.button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pt-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-4xl font-bold text-white mb-4">Crea Album</h1>
          <p className="text-white/80">Trasforma i tuoi momenti in un album ricordi</p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-center space-x-4 mb-4">
            {[1, 2, 3, 4].map((stepNum) => (
              <div
                key={stepNum}
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                  step >= stepNum 
                    ? 'bg-white text-black' 
                    : 'bg-white/20 text-white/60'
                }`}
              >
                {stepNum}
              </div>
            ))}
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{ 
                width: `${(step / 4) * 100}%`,
                backgroundColor: '#FF6B6B'
              }}
            />
          </div>
        </div>

        {/* Step Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
        >
          {renderStep()}
        </motion.div>
      </div>
    </div>
  );
};

export default AlbumCreator;