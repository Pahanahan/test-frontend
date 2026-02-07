export interface Tariff {
  id: string;
  promotion: number;
  period: string;
  price: number;
  full_price: number;
  is_best: boolean;
  text: string;
}

export interface TimeLeft {
  timeLeft: number;
}
