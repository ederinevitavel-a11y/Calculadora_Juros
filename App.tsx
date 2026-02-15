
import React, { useState, useCallback, useEffect } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Percent, 
  ArrowRight,
  LayoutList,
  Sun,
  Moon
} from 'lucide-react';
import { CalculationResult, CalculationData, RateType, PeriodType } from './types';
import InputGroup from './components/InputGroup';
import ResultCard from './components/ResultCard';
import InvestmentChart from './components/InvestmentChart';
import ResultsTable from './components/ResultsTable';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [inputs, setInputs] = useState<any>({
    initialValue: '1000',
    monthlyContribution: '500',
    interestRate: '1',
    rateType: 'monthly',
    period: '120',
    periodType: 'months'
  });

  const [results, setResults] = useState<CalculationResult | null>(null);

  // Efeito para aplicar a classe 'dark' no elemento raiz
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const calculate = useCallback(() => {
    const initialValue = parseFloat(inputs.initialValue) || 0;
    const monthlyContribution = parseFloat(inputs.monthlyContribution) || 0;
    const interestRate = parseFloat(inputs.interestRate) || 0;
    const periodValue = parseFloat(inputs.period) || 0;
    
    const { rateType, periodType } = inputs;

    const totalMonths = periodType === 'years' ? periodValue * 12 : periodValue;
    const monthlyRate = rateType === 'yearly' 
      ? Math.pow(1 + interestRate / 100, 1 / 12) - 1 
      : interestRate / 100;

    const evolution: CalculationData[] = [];
    let currentTotal = initialValue;
    let totalInvested = initialValue;

    evolution.push({
      month: 0,
      total: currentTotal,
      invested: totalInvested,
      interest: 0,
      monthlyInterest: 0
    });

    for (let m = 1; m <= totalMonths; m++) {
      const interestEarned = currentTotal * monthlyRate;
      currentTotal = currentTotal + interestEarned + monthlyContribution;
      totalInvested += monthlyContribution;
      
      evolution.push({
        month: m,
        total: currentTotal,
        invested: totalInvested,
        interest: currentTotal - totalInvested,
        monthlyInterest: interestEarned
      });
    }

    setResults({
      finalAmount: currentTotal,
      totalInvested,
      totalInterest: currentTotal - totalInvested,
      evolution
    });
  }, [inputs]);

  useEffect(() => {
    calculate();
  }, [calculate]);

  const handleInputChange = (field: string, value: string) => {
    setInputs((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen pb-20 px-4 md:px-8 bg-[#f8fafc] dark:bg-[#05101a] transition-colors duration-500">
      
      {/* Dark Mode Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <button 
          onClick={toggleDarkMode}
          className="p-3 rounded-full bg-white dark:bg-[#0A2A43] shadow-lg border border-gray-100 dark:border-white/10 text-[#0A2A43] dark:text-[#1ABC9C] transition-all hover:scale-110 active:scale-95"
          title={isDarkMode ? "Modo Claro" : "Modo Escuro"}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <header className="py-12 flex flex-col items-center justify-center gap-2">
        <div className="flex items-center gap-3">
          <div className="bg-[#0A2A43] dark:bg-blue-950 p-2.5 rounded-xl shadow-lg shadow-blue-900/10 transition-colors">
            <TrendingUp size={32} className="text-[#1ABC9C]" />
          </div>
          <h1 className="text-3xl font-extrabold text-[#0A2A43] dark:text-white tracking-tight">
            RN <span className="text-[#1ABC9C]">Assessoria</span>
          </h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 font-medium">Calculadora de Juros Compostos</p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="flex flex-col gap-8 bg-white dark:bg-[#0A2A43] p-8 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-white/10 h-fit sticky top-8 transition-colors">
            <div className="flex items-center gap-2 text-[#0A2A43] dark:text-white mb-2 border-b border-gray-50 dark:border-white/5 pb-4">
              <Calculator size={20} className="text-[#1ABC9C]" />
              <h2 className="text-xl font-bold">Simulação</h2>
            </div>

            <div className="space-y-6">
              <InputGroup 
                label="Valor Inicial"
                value={inputs.initialValue}
                onChange={(e) => handleInputChange('initialValue', e.target.value)}
                icon={<DollarSign size={18} />}
                suffix="R$"
              />

              <InputGroup 
                label="Aporte Mensal"
                value={inputs.monthlyContribution}
                onChange={(e) => handleInputChange('monthlyContribution', e.target.value)}
                icon={<ArrowRight size={18} />}
                suffix="R$"
              />

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-end gap-3">
                  <div className="flex-1">
                    <InputGroup 
                      label="Taxa de Juros"
                      value={inputs.interestRate}
                      onChange={(e) => handleInputChange('interestRate', e.target.value)}
                      icon={<Percent size={18} />}
                      suffix="%"
                    />
                  </div>
                  <div className="w-1/3">
                    <select 
                      value={inputs.rateType}
                      onChange={(e) => handleInputChange('rateType', e.target.value as RateType)}
                      className="w-full p-3 border border-gray-200 dark:border-white/10 rounded-lg bg-gray-50 dark:bg-[#05101a] text-sm font-semibold text-[#0A2A43] dark:text-white focus:ring-2 focus:ring-[#1ABC9C] outline-none cursor-pointer transition-colors"
                    >
                      <option value="monthly">Ao mês</option>
                      <option value="yearly">Ao ano</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-end gap-3">
                  <div className="flex-1">
                    <InputGroup 
                      label="Período"
                      value={inputs.period}
                      onChange={(e) => handleInputChange('period', e.target.value)}
                      icon={<Calendar size={18} />}
                    />
                  </div>
                  <div className="w-1/3">
                    <select 
                      value={inputs.periodType}
                      onChange={(e) => handleInputChange('periodType', e.target.value as PeriodType)}
                      className="w-full p-3 border border-gray-200 dark:border-white/10 rounded-lg bg-gray-50 dark:bg-[#05101a] text-sm font-semibold text-[#0A2A43] dark:text-white focus:ring-2 focus:ring-[#1ABC9C] outline-none cursor-pointer transition-colors"
                    >
                      <option value="months">Meses</option>
                      <option value="years">Anos</option>
                    </select>
                  </div>
                </div>
              </div>

              <button 
                onClick={calculate}
                className="w-full bg-[#2ECC71] hover:bg-[#27ae60] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-green-100 dark:shadow-none flex items-center justify-center gap-2 mt-4 active:scale-95 group"
              >
                <Calculator size={20} className="group-hover:scale-110 transition-transform" />
                Calcular Resultado
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-8">
          {results ? (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ResultCard 
                  label="Montante Final" 
                  value={results.finalAmount} 
                  variant="blue" 
                  isDark={isDarkMode}
                />
                <ResultCard 
                  label="Total Investido" 
                  value={results.totalInvested} 
                  variant="teal" 
                  isDark={isDarkMode}
                />
                <ResultCard 
                  label="Juros Acumulados" 
                  value={results.totalInterest} 
                  variant="green" 
                  isDark={isDarkMode}
                />
              </div>

              <InvestmentChart data={results.evolution} isDarkMode={isDarkMode} />

              <ResultsTable data={results.evolution} />
              
              <div className="bg-white dark:bg-[#0A2A43] p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-white/10 transition-colors">
                <div className="flex items-center gap-2 mb-6 border-b border-gray-50 dark:border-white/5 pb-4">
                  <LayoutList size={20} className="text-[#1ABC9C]" />
                  <h3 className="text-xl font-bold text-[#0A2A43] dark:text-white">Resumo Estratégico</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-5 rounded-2xl bg-teal-50/50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-900/20 hover:shadow-md transition-shadow">
                    <p className="text-sm text-teal-800 dark:text-[#1ABC9C] font-semibold mb-1 uppercase tracking-tight">Rentabilidade Bruta</p>
                    <p className="text-3xl font-black text-teal-900 dark:text-white">
                      {((results.totalInterest / (results.totalInvested || 1)) * 100).toFixed(2)}%
                    </p>
                    <p className="text-xs text-teal-700 dark:text-gray-400 mt-2 leading-relaxed font-medium">O seu dinheiro trabalhou para você e rendeu juros sobre capital investido.</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 hover:shadow-md transition-shadow">
                    <p className="text-sm text-blue-800 dark:text-[#1ABC9C] font-semibold mb-1 uppercase tracking-tight">Méd. de Juros Mensal</p>
                    <p className="text-3xl font-black text-blue-900 dark:text-white">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(results.totalInterest / (results.evolution.length > 1 ? results.evolution.length - 1 : 1))}
                    </p>
                    <p className="text-xs text-blue-700 dark:text-gray-400 mt-2 leading-relaxed font-medium">Média mensal de juros gerados ao longo do período.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-12 bg-white dark:bg-[#0A2A43] rounded-3xl border-2 border-dashed border-gray-100 dark:border-white/5 transition-colors">
              <div className="bg-gray-50 dark:bg-[#05101a] p-6 rounded-full mb-6">
                <TrendingUp size={64} className="text-gray-200 dark:text-gray-800" />
              </div>
              <h3 className="text-2xl font-bold text-[#0A2A43] dark:text-white mb-2">Pronto para simular?</h3>
              <p className="text-gray-400 dark:text-gray-500 max-w-sm">Ajuste os valores ao lado para ver a mágica dos juros compostos em ação.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="mt-20 py-8 border-t border-gray-100 dark:border-white/5 text-center text-gray-400 dark:text-gray-600 text-sm">
        <p className="font-semibold text-gray-500 dark:text-gray-500 mb-1 tracking-wide uppercase text-xs">RN Assessoria Financeira</p>
        <p>© {new Date().getFullYear()} - Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default App;
