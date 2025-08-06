import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Plane, Camera, MapPin } from 'lucide-react';

const HeroSection: React.FC = () => {
  const floatingIcons = [
    { Icon: Heart, delay: 0, color: 'text-coral' },
    { Icon: Plane, delay: 0.5, color: 'text-turquoise' },
    { Icon: Camera, delay: 1, color: 'text-gold' },
    { Icon: MapPin, delay: 1.5, color: 'text-accent' }
  ];

  return (
    <div className="relative overflow-hidden py-20 px-6">
      {/* Background SVG Mountains */}
      <div className="absolute inset-0 opacity-10">
        <svg viewBox="0 0 1200 300" className="w-full h-full">
          <path 
            d="M0,200 Q300,50 600,100 T1200,150 L1200,300 L0,300 Z" 
            fill="currentColor" 
            className="text-white"
          />
          <path 
            d="M0,250 Q400,100 800,150 T1200,200 L1200,300 L0,300 Z" 
            fill="currentColor" 
            className="text-white/50"
          />
        </svg>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Floating Icons */}
        <div className="absolute inset-0">
          {floatingIcons.map(({ Icon, delay, color }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: [0, 1, 0], 
                y: [-20, -40, -20],
                x: [0, Math.sin(index) * 20, 0]
              }}
              transition={{
                duration: 4,
                delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className={`absolute ${color}`}
              style={{
                top: `${20 + index * 15}%`,
                left: `${10 + index * 20}%`
              }}
            >
              <Icon className="w-8 h-8" />
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Illustration */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="mb-8"
          >
            <div className="text-9xl mb-4">🐕‍🦺</div>
            <div className="flex justify-center items-center space-x-4 text-6xl">
              <span>👨‍👩‍👧‍👦</span>
              <span className="text-4xl">✈️</span>
              <span>🏔️</span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="title-font text-6xl md:text-8xl text-white mb-6 leading-tight"
          >
            Paw<span className="text-coral">Travel</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Crea ricordi indimenticabili con i tuoi amici a quattro zampe. 
            Organizza, documenta e rivivi ogni momento speciale dei vostri viaggi insieme! 🐾
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-8 text-center"
          >
            <div className="glass-effect px-6 py-4 rounded-2xl">
              <div className="text-3xl font-bold text-white">🗺️</div>
              <div className="text-white/80 font-medium">Luoghi Visitati</div>
            </div>
            <div className="glass-effect px-6 py-4 rounded-2xl">
              <div className="text-3xl font-bold text-white">📸</div>
              <div className="text-white/80 font-medium">Ricordi Creati</div>
            </div>
            <div className="glass-effect px-6 py-4 rounded-2xl">
              <div className="text-3xl font-bold text-white">🏥</div>
              <div className="text-white/80 font-medium">Controlli Medici</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;