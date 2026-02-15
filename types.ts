
export interface CalculationData {
  month: number;
  total: number;
  invested: number;
  interest: number; // Juros acumulados
  monthlyInterest: number; // Juros do mês específico
}

export interface CalculationResult {
  finalAmount: number;
  totalInvested: number;
  totalInterest: number;
  evolution: CalculationData[];
}

export type RateType = 'monthly' | 'yearly';
export type PeriodType = 'months' | 'years';

export interface CalculationInputs {
  initialValue: number;
  monthlyContribution: number;
  interestRate: number;
  rateType: RateType;
  period: number;
  periodType: PeriodType;
}
