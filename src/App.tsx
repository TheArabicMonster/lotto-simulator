import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

// 🎰 SIMULATEUR MEME - TOUS LES TICKETS GAGNENT LE JACKPOT

const JACKPOT_AMOUNT = "€125,000,000";

// Sons visuels (texte qui apparaît)
const WIN_MESSAGES = [
  "JACKPOT !!!!",
  "TU ES MILLIARDAIRE !",
  "FÉLICITATIONS !!!!",
  "OMG OMG OMG",
  "C'EST INCRRRROYABLE",
  "TU AS GAGNÉ TOUT !",
  "💰💰💰💰💰",
  "🎉🎉🎉🎉🎉",
  "IMPOSSIBLE MAIS VRAI !",
  "APPELLE TA MÈRE !"
];

const Notification = ({ message, x, y, onClose }: { message: string; x: number; y: number; onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      exit={{ scale: 0, x: 500 }}
      className="notification-meme"
      style={{ left: x, top: y }}
    >
      <div className="notification-content">
        <span className="notification-emoji">🚨</span>
        <span className="notification-text">{message}</span>
      </div>
    </motion.div>
  );
};

const Explosion = ({ x, y }: { x: number; y: number }) => {
  const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
  
  return (
    <div className="explosion-container" style={{ left: x, top: y }}>
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="explosion-particle"
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{
            scale: [0, 2, 0],
            x: (Math.random() - 0.5) * 400,
            y: (Math.random() - 0.5) * 400,
            rotate: Math.random() * 720
          }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ backgroundColor: colors[i % colors.length] }}
        />
      ))}
    </div>
  );
};

const Confetti = () => {
  return (
    <div className="confetti-container">
      {Array.from({ length: 100 }).map((_, i) => (
        <motion.div
          key={i}
          className="confetti"
          initial={{ 
            y: -20, 
            x: Math.random() * window.innerWidth,
            rotate: 0,
            scale: 1
          }}
          animate={{ 
            y: window.innerHeight + 20,
            rotate: Math.random() * 360 * 5,
            x: Math.random() * window.innerWidth
          }}
          transition={{ 
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
            left: Math.random() * 100 + '%'
          }}
        />
      ))}
    </div>
  );
};

const MoneyRain = () => {
  return (
    <div className="money-rain">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="money-bill"
          initial={{ y: -50, x: Math.random() * window.innerWidth, rotate: 0 }}
          animate={{ 
            y: window.innerHeight + 50,
            rotate: Math.random() * 360
          }}
          transition={{ 
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        >
          💵
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won'>('idle');
  const [notifications, setNotifications] = useState<{id: number; message: string; x: number; y: number}[]>([]);
  const [explosions, setExplosions] = useState<{id: number; x: number; y: number}[]>([]);
  const [showJackpot, setShowJackpot] = useState(false);
  const [counter, setCounter] = useState(0);

  const addNotification = useCallback(() => {
    const id = Date.now() + Math.random();
    const message = WIN_MESSAGES[Math.floor(Math.random() * WIN_MESSAGES.length)];
    const x = Math.random() * (window.innerWidth - 250);
    const y = Math.random() * (window.innerHeight - 100);
    
    setNotifications(prev => [...prev, { id, message, x, y }]);
  }, []);

  const addExplosion = useCallback((x: number, y: number) => {
    const id = Date.now() + Math.random();
    setExplosions(prev => [...prev, { id, x, y }]);
    setTimeout(() => {
      setExplosions(prev => prev.filter(e => e.id !== id));
    }, 1000);
  }, []);

  const playGame = () => {
    setGameState('playing');
    
    // Effet de clic partout
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        addExplosion(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight
        );
      }, i * 100);
    }

    // Afficher le jackpot après 500ms
    setTimeout(() => {
      setGameState('won');
      setShowJackpot(true);
      
      // Spam de notifications
      for (let i = 0; i < 20; i++) {
        setTimeout(() => addNotification(), i * 200);
      }

      // Compteur qui monte vite
      const interval = setInterval(() => {
        setCounter(prev => {
          if (prev >= 999999) {
            clearInterval(interval);
            return 999999;
          }
          return prev + 12345;
        });
      }, 50);

    }, 500);
  };

  const removeNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Relancer le spam toutes les 3 secondes si gagné
  useEffect(() => {
    if (gameState === 'won') {
      const interval = setInterval(() => {
        addNotification();
        addExplosion(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight
        );
      }, 800);
      return () => clearInterval(interval);
    }
  }, [gameState, addNotification, addExplosion]);

  return (
    <div className="meme-container">
      {/* Effets de fond */}
      {gameState === 'won' && <Confetti />}
      {gameState === 'won' && <MoneyRain />}
      
      {/* Explosions */}
      <AnimatePresence>
        {explosions.map(exp => (
          <Explosion key={exp.id} x={exp.x} y={exp.y} />
        ))}
      </AnimatePresence>

      {/* Notifications */}
      <AnimatePresence>
        {notifications.map(notif => (
          <Notification
            key={notif.id}
            message={notif.message}
            x={notif.x}
            y={notif.y}
            onClose={() => removeNotification(notif.id)}
          />
        ))}
      </AnimatePresence>

      {/* CONTENU PRINCIPAL */}
      <div className="main-content">
        {/* HEADER */}
        <motion.h1 
          className="meme-title"
          animate={gameState === 'won' ? {
            scale: [1, 1.5, 1],
            rotate: [0, 5, -5, 0]
          } : {}}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          🎰 LOTTO SIMULATOR 🎰
        </motion.h1>

        <p className="meme-subtitle">
          100% DES JOUEURS GAGNENT !*
        </p>
        <p className="meme-small">*selon nos calculs très scientifiques</p>

        {/* ZONE DE JEU */}
        <div className="game-zone">
          {gameState === 'idle' && (
            <motion.button
              whileHover={{ scale: 1.1, rotate: 3 }}
              whileTap={{ scale: 0.9 }}
              onClick={playGame}
              className="meme-button"
            >
              <span className="button-text">🎲 ACHETER TICKET (2€)</span>
              <span className="button-sparkle">✨</span>
            </motion.button>
          )}

          {gameState === 'playing' && (
            <motion.div 
              className="loading-text"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 0.2, repeat: Infinity }}
            >
              TIRAGE EN COURS...
            </motion.div>
          )}

          {gameState === 'won' && (
            <motion.div 
              className="jackpot-display"
              initial={{ scale: 0, rotate: -720 }}
              animate={{ 
                scale: 1, 
                rotate: 0,
                y: [0, -20, 0]
              }}
              transition={{ 
                y: { duration: 0.3, repeat: Infinity }
              }}
            >
              <div className="jackpot-label">💰 JACKPOT 💰</div>
              <div className="jackpot-amount">{JACKPOT_AMOUNT}</div>
              <motion.div 
                className="jackpot-emoji"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                🎉
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* STATS */}
        {gameState === 'won' && (
          <motion.div 
            className="stats-meme"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="stat-item">
              <span className="stat-number">{counter.toLocaleString()}</span>
              <span className="stat-label">NOTIFICATIONS ENVOYÉES</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">∞</span>
              <span className="stat-label">BONHEUR GÉNÉRÉ</span>
            </div>
          </motion.div>
        )}

        {/* BOUTON REJOUER */}
        {gameState === 'won' && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setGameState('idle');
              setShowJackpot(false);
              setNotifications([]);
              setCounter(0);
            }}
            className="replay-button"
          >
            🔄 REJOUER (TU GAGNERAS ENCORE)
          </motion.button>
        )}

        {/* DISCLAIMER */}
        <p className="disclaimer">
          Ce simulateur est 100% réel*<br/>
          *non
        </p>
      </div>
    </div>
  );
}
