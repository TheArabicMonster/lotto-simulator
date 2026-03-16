import { motion } from 'framer-motion';
import { Trophy, XCircle, Sparkles } from 'lucide-react';
import { LottoResult } from '../types/lotto';
import { formatCurrency } from '../utils/lottoLogic';

interface ResultDisplayProps {
  result: LottoResult | null;
  isRevealing: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isRevealing }) => {
  if (!result || !isRevealing) return null;

  const hasWon = result.prize > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl p-6 mt-6 border-2 border-gray-100"
    >
      <div className="text-center">
        {hasWon ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              {result.rank}
            </h2>
            <p className="text-4xl font-bold text-green-500 mb-4">
              {formatCurrency(result.prize)}
            </p>
            <Sparkles className="w-8 h-8 text-yellow-400 mx-auto animate-bounce" />
          </motion.div>
        ) : (
          <motion.div>
            <XCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">
              {result.rank}
            </h2>
            <p className="text-gray-500">Pas de gain cette fois...</p>
          </motion.div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="text-sm font-semibold text-gray-600 mb-3">Numéros gagnants :</h4>
          <div className="flex justify-center gap-2 mb-2">
            {result.winningNumbers.map((num, idx) => (
              <span
                key={idx}
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold
                  ${result.ticket.numbers.includes(num) 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-200 text-gray-600'}
                `}
              >
                {num}
              </span>
            ))}
          </div>
          <div className="flex justify-center">
            <span className={`
              w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
              ${result.matchedSpecial ? 'bg-green-500 text-white' : 'bg-yellow-100 text-yellow-700'}
            `}>
              {result.specialNumber}
            </span>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-500">
          Vos numéros: {result.ticket.numbers.join(', ')} + {result.ticket.specialNumber}
        </div>
      </div>
    </motion.div>
  );
};
