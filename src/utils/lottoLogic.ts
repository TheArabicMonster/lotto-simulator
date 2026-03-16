import { LottoTicket, LottoResult, LottoNumber } from '../types/lotto';

export const generateRandomNumbers = (count: number, max: number): number[] => {
  const numbers: number[] = [];
  while (numbers.length < count) {
    const num = Math.floor(Math.random() * max) + 1;
    if (!numbers.includes(num)) {
      numbers.push(num);
    }
  }
  return numbers.sort((a, b) => a - b);
};

export const generateWinningNumbers = (): { numbers: number[]; special: number } => {
  return {
    numbers: generateRandomNumbers(5, 49),
    special: Math.floor(Math.random() * 10) + 1
  };
};

export const calculatePrize = (matchedNumbers: number, matchedSpecial: boolean): { prize: number; rank: string } => {
  if (matchedNumbers === 5 && matchedSpecial) {
    return { prize: 1000000, rank: 'Jackpot ! 🎰' };
  } else if (matchedNumbers === 5) {
    return { prize: 100000, rank: '2ème rang 🥈' };
  } else if (matchedNumbers === 4 && matchedSpecial) {
    return { prize: 1000, rank: '3ème rang 🥉' };
  } else if (matchedNumbers === 4) {
    return { prize: 500, rank: '4ème rang' };
  } else if (matchedNumbers === 3 && matchedSpecial) {
    return { prize: 50, rank: '5ème rang' };
  } else if (matchedNumbers === 3) {
    return { prize: 20, rank: '6ème rang' };
  } else if (matchedNumbers === 2 && matchedSpecial) {
    return { prize: 10, rank: '7ème rang' };
  } else if (matchedNumbers === 2) {
    return { prize: 5, rank: '8ème rang' };
  } else if (matchedNumbers === 1 && matchedSpecial) {
    return { prize: 2, rank: '9ème rang' };
  }
  return { prize: 0, rank: 'Perdu 😢' };
};

export const checkResult = (ticket: LottoTicket): LottoResult => {
  const winning = generateWinningNumbers();
  
  const matchedNumbers = ticket.numbers.filter(n => winning.numbers.includes(n)).length;
  const matchedSpecial = ticket.specialNumber === winning.special;
  
  const { prize, rank } = calculatePrize(matchedNumbers, matchedSpecial);
  
  return {
    winningNumbers: winning.numbers,
    specialNumber: winning.special,
    ticket,
    matchedNumbers,
    matchedSpecial,
    prize,
    rank
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(amount);
};
