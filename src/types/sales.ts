export interface SalesData {
  month: string;
  sales: number;
  year: number;
}

export interface YearlySalesData {
  year: number;
  totalSales: number;
  monthlyData: SalesData[];
}

export interface ChartType {
  type: 'bar' | 'line' | 'pie';
  label: string;
}

export interface FilterOptions {
  minSales: number;
  year: number;
}
