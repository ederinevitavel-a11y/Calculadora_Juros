
import React from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { CalculationData } from '../types';

interface InvestmentChartProps {
  data: CalculationData[];
  isDarkMode?: boolean;
}

const InvestmentChart: React.FC<InvestmentChartProps> = ({ data, isDarkMode }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(value);
  };

  const textColor = isDarkMode ? '#94a3b8' : '#64748b';
  const gridColor = isDarkMode ? '#1e293b' : '#f0f0f0';

  return (
    <div className="w-full h-[400px] mt-8 bg-white dark:bg-[#0A2A43] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 transition-colors">
      <h3 className="text-lg font-bold text-[#0A2A43] dark:text-white mb-6">Evolução do Patrimônio</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1ABC9C" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#1ABC9C" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={isDarkMode ? '#ffffff' : '#0A2A43'} stopOpacity={0.1}/>
              <stop offset="95%" stopColor={isDarkMode ? '#ffffff' : '#0A2A43'} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 12, fill: textColor }} 
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tickFormatter={(value) => `R$ ${value / 1000}k`}
            tick={{ fontSize: 12, fill: textColor }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            formatter={(value: number) => formatCurrency(value)}
            labelFormatter={(label) => `Mês ${label}`}
            contentStyle={{ 
              borderRadius: '12px', 
              border: 'none', 
              boxShadow: '0 4px 15px -1px rgb(0 0 0 / 0.1)',
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
              color: isDarkMode ? '#ffffff' : '#000000'
            }}
            itemStyle={{ color: isDarkMode ? '#ffffff' : '#0A2A43' }}
          />
          <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
          <Area 
            type="monotone" 
            dataKey="total" 
            name="Montante Total" 
            stroke="#1ABC9C" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorTotal)" 
          />
          <Area 
            type="monotone" 
            dataKey="invested" 
            name="Total Investido" 
            stroke={isDarkMode ? '#ffffff' : '#0A2A43'} 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorInvested)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InvestmentChart;
