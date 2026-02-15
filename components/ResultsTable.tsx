
import React from 'react';
import { CalculationData } from '../types';

interface ResultsTableProps {
  data: CalculationData[];
}

const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="w-full bg-white dark:bg-[#0A2A43] rounded-3xl shadow-sm border border-gray-100 dark:border-blue-900/30 overflow-hidden transition-colors">
      <div className="p-6 border-b border-gray-50 dark:border-blue-900/20 flex items-center justify-between bg-gray-50/50 dark:bg-black/10">
        <h3 className="text-lg font-bold text-[#0A2A43] dark:text-white">Tabela de Evolução</h3>
        <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">{data.length - 1} Períodos</span>
      </div>
      <div className="overflow-x-auto max-h-[500px] overflow-y-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white dark:bg-[#0A2A43] sticky top-0 z-10 shadow-sm transition-colors">
              <th className="p-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-blue-900/20">Mês</th>
              <th className="p-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-blue-900/20">Juros (Mês)</th>
              <th className="p-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-blue-900/20">Juros Acumulados</th>
              <th className="p-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-blue-900/20">Investido</th>
              <th className="p-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-blue-900/20 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-blue-900/10">
            {data.map((row) => (
              <tr key={row.month} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors group">
                <td className="p-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-white/5 group-hover:bg-[#1ABC9C]/10 group-hover:text-[#1ABC9C] transition-colors">
                    {row.month}
                  </span>
                </td>
                <td className="p-4 text-sm text-gray-500 dark:text-gray-400">
                  {formatCurrency(row.monthlyInterest)}
                </td>
                <td className="p-4 text-sm text-gray-500 dark:text-gray-400">
                  {formatCurrency(row.interest)}
                </td>
                <td className="p-4 text-sm text-gray-500 dark:text-gray-400">
                  {formatCurrency(row.invested)}
                </td>
                <td className="p-4 text-sm font-bold text-[#0A2A43] dark:text-white text-right">
                  {formatCurrency(row.total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsTable;
