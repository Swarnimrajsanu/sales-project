import { YearlySalesData } from '@/types/sales';

// Mock sales data inspired by real e-commerce and retail patterns
export const mockSalesData: YearlySalesData[] = [
  {
    year: 2022,
    totalSales: 2450000,
    monthlyData: [
      { month: 'Jan', sales: 180000, year: 2022 },
      { month: 'Feb', sales: 195000, year: 2022 },
      { month: 'Mar', sales: 220000, year: 2022 },
      { month: 'Apr', sales: 210000, year: 2022 },
      { month: 'May', sales: 230000, year: 2022 },
      { month: 'Jun', sales: 250000, year: 2022 },
      { month: 'Jul', sales: 240000, year: 2022 },
      { month: 'Aug', sales: 260000, year: 2022 },
      { month: 'Sep', sales: 280000, year: 2022 },
      { month: 'Oct', sales: 300000, year: 2022 },
      { month: 'Nov', sales: 320000, year: 2022 },
      { month: 'Dec', sales: 350000, year: 2022 },
    ]
  },
  {
    year: 2023,
    totalSales: 3120000,
    monthlyData: [
      { month: 'Jan', sales: 220000, year: 2023 },
      { month: 'Feb', sales: 240000, year: 2023 },
      { month: 'Mar', sales: 270000, year: 2023 },
      { month: 'Apr', sales: 260000, year: 2023 },
      { month: 'May', sales: 290000, year: 2023 },
      { month: 'Jun', sales: 310000, year: 2023 },
      { month: 'Jul', sales: 300000, year: 2023 },
      { month: 'Aug', sales: 330000, year: 2023 },
      { month: 'Sep', sales: 350000, year: 2023 },
      { month: 'Oct', sales: 380000, year: 2023 },
      { month: 'Nov', sales: 400000, year: 2023 },
      { month: 'Dec', sales: 450000, year: 2023 },
    ]
  },
  {
    year: 2024,
    totalSales: 3840000,
    monthlyData: [
      { month: 'Jan', sales: 280000, year: 2024 },
      { month: 'Feb', sales: 300000, year: 2024 },
      { month: 'Mar', sales: 330000, year: 2024 },
      { month: 'Apr', sales: 320000, year: 2024 },
      { month: 'May', sales: 350000, year: 2024 },
      { month: 'Jun', sales: 380000, year: 2024 },
      { month: 'Jul', sales: 370000, year: 2024 },
      { month: 'Aug', sales: 400000, year: 2024 },
      { month: 'Sep', sales: 420000, year: 2024 },
      { month: 'Oct', sales: 450000, year: 2024 },
      { month: 'Nov', sales: 480000, year: 2024 },
      { month: 'Dec', sales: 520000, year: 2024 },
    ]
  }
];

export const getSalesDataByYear = (year: number) => {
  return mockSalesData.find(data => data.year === year);
};

export const getAllSalesData = () => {
  return mockSalesData;
};

export const getFilteredSalesData = (minSales: number, year?: number) => {
  let data = year ? [getSalesDataByYear(year)] : mockSalesData;
  data = data.filter(Boolean);
  
  return data.map(yearlyData => ({
    ...yearlyData!,
    monthlyData: yearlyData!.monthlyData.filter(month => month.sales >= minSales)
  }));
};
