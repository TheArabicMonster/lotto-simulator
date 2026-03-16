import { TrendingUp, TrendingDown, Ticket, Trophy } from 'lucide-react';
import { GameStats } from '../types/lotto';
import { formatCurrency } from '../utils/lottoLogic';

interface StatsProps {
  stats: GameStats;
}

export const Stats: React.FC<StatsProps> = ({ stats }) => {
  const balance = stats.totalWon - stats.totalSpent;
  const isPositive = balance >= 0;

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-xl p-6 text-white mb-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Trophy className="w-5 h-5" />
        Statistiques
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-sm opacity-80">Tickets joués</p>
          <p className="text-2xl font-bold flex items-center gap-2">
            <Ticket className="w-5 h-5" />
            {stats.ticketsPlayed}
          </p>
        </div>
        
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-sm opacity-80">Dépensé</p>
          <p className="text-2xl font-bold text-red-300">
            {formatCurrency(stats.totalSpent)}
          </p>
        </div>
        
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-sm opacity-80">Gagné</p>
          <p className="text-2xl font-bold text-green-300">
            {formatCurrency(stats.totalWon)}
          </p>
        </div>
        
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-sm opacity-80">Balance</p>
          <p className={`text-2xl font-bold flex items-center gap-2 ${isPositive ? 'text-green-300' : 'text-red-300'}`}>
            {isPositive ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
            {formatCurrency(balance)}
          </p>
        </div>
      </div>

      {stats.bestWin > 0 && (
        <div className="mt-4 pt-4 border-t border-white/20">
          <p className="text-sm opacity-80">Meilleur gain</p>
          <p className="text-xl font-bold text-yellow-300">
            {formatCurrency(stats.bestWin)}
          </p>
        </div>
      )}
    </div>
  );
};
