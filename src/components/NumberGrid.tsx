import { motion } from 'framer-motion';
import { LottoNumber } from '../types/lotto';

interface NumberGridProps {
  selectedNumbers: number[];
  specialNumber: number | null;
  winningNumbers?: number[];
  winningSpecial?: number;
  gameState: string;
  onToggleNumber: (num: number) => void;
  onSetSpecial: (num: number) => void;
}

export const NumberGrid: React.FC<NumberGridProps> = ({
  selectedNumbers,
  specialNumber,
  winningNumbers,
  winningSpecial,
  gameState,
  onToggleNumber,
  onSetSpecial
}) => {
  const isRevealing = gameState === 'revealing' || gameState === 'finished';
  
  const getNumberStatus = (num: number): string => {
    if (isRevealing && winningNumbers?.includes(num)) {
      return selectedNumbers.includes(num) ? 'winning-matched' : 'winning';
    }
    if (selectedNumbers.includes(num)) return 'selected';
    return 'default';
  };

  return (
    <div className="space-y-6">
      {/* Grille principale 1-49 */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-3">
          Choisissez 5 numéros (1-49)
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 49 }, (_, i) => i + 1).map((num) => {
            const status = getNumberStatus(num);
            const isDisabled = !selectedNumbers.includes(num) && selectedNumbers.length >= 5 && gameState === 'selecting';
            
            return (
              <motion.button
                key={num}
                whileHover={{ scale: isDisabled ? 1 : 1.1 }}
                whileTap={{ scale: isDisabled ? 1 : 0.95 }}
                onClick={() => onToggleNumber(num)}
                disabled={isDisabled}
                className={`
                  w-10 h-10 rounded-full font-bold text-sm transition-all duration-200
                  ${status === 'selected' ? 'bg-blue-500 text-white shadow-lg' : ''}
                  ${status === 'winning-matched' ? 'bg-green-500 text-white shadow-lg ring-4 ring-green-300' : ''}
                  ${status === 'winning' ? 'bg-yellow-400 text-gray-800' : ''}
                  ${status === 'default' ? 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-300' : ''}
                  ${isDisabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                {num}
              </motion.button>
            );
          })}
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Sélectionnés: {selectedNumbers.length}/5
        </p>
      </div>

      {/* Numéro spécial 1-10 */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-3">
          Numéro Chance (1-10)
        </h3>
        <div className="flex gap-2 justify-center">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => {
            const isSelected = specialNumber === num;
            const isWinning = isRevealing && winningSpecial === num;
            
            return (
              <motion.button
                key={`special-${num}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSetSpecial(num)}
                disabled={gameState !== 'selecting' && gameState !== 'idle'}
                className={`
                  w-12 h-12 rounded-full font-bold text-lg transition-all duration-200
                  ${isWinning && isSelected ? 'bg-green-500 text-white ring-4 ring-green-300' : ''}
                  ${isWinning && !isSelected ? 'bg-yellow-400 text-gray-800' : ''}
                  ${isSelected && !isWinning ? 'bg-red-500 text-white shadow-lg' : ''}
                  ${!isSelected && !isWinning ? 'bg-white text-gray-700 border-2 border-red-200 hover:border-red-400' : ''}
                `}
              >
                {num}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
