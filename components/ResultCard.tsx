
import React from 'react';

interface ResultCardProps {
  label: string;
  value: number;
  variant: 'green' | 'blue' | 'teal';
  isDark?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ label, value, variant, isDark }) => {
  const bgStyles = {
    green: 'bg-[#2ECC71] text-white shadow-green-900/5',
    blue: isDark ? 'bg-white text-[#0A2A43] shadow-none' : 'bg-[#0A2A43] text-white shadow-blue-900/10',
    teal: 'bg-[#1ABC9C] text-white shadow-teal-900/5',
  };

  const formattedValue = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

  return (
    <div className={`${bgStyles[variant]} p-6 rounded-2xl shadow-lg transition-all hover:scale-[1.02] flex flex-col gap-1`}>
      <span className="text-xs font-medium uppercase tracking-wider opacity-90">{label}</span>
      <span className="text-2xl md:text-3xl font-bold tracking-tight">{formattedValue}</span>
    </div>
  );
};

export default ResultCard;
