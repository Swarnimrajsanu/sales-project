import React from 'react';
import { Card } from '@/components/atoms/Card';
import { YearlySalesData } from '@/types/sales';
import { TrendingUp, DollarSign, Calendar } from 'lucide-react';

interface SalesStatsProps {
  data: YearlySalesData[];
}

export const SalesStats: React.FC<SalesStatsProps> = ({ data }) => {
  const currentYear = data[data.length - 1];
  const previousYear = data[data.length - 2];
  
  const currentTotal = currentYear?.totalSales || 0;
  const previousTotal = previousYear?.totalSales || 0;
  const growthRate = previousTotal > 0 ? ((currentTotal - previousTotal) / previousTotal) * 100 : 0;
  
  const averageMonthly = currentTotal / 12;
  const bestMonth = currentYear?.monthlyData.reduce((max, month) => 
    month.sales > max.sales ? month : max
  ) || { month: 'N/A', sales: 0 };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium">Total Sales</p>
            <p className="text-2xl font-bold">${currentTotal.toLocaleString()}</p>
          </div>
          <DollarSign className="h-8 w-8 text-blue-200" />
        </div>
      </Card>

      <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium">Growth Rate</p>
            <p className="text-2xl font-bold">{growthRate.toFixed(1)}%</p>
          </div>
          <TrendingUp className="h-8 w-8 text-green-200" />
        </div>
      </Card>

      <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm font-medium">Avg Monthly</p>
            <p className="text-2xl font-bold">${averageMonthly.toLocaleString()}</p>
          </div>
          <Calendar className="h-8 w-8 text-purple-200" />
        </div>
      </Card>

      <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-100 text-sm font-medium">Best Month</p>
            <p className="text-2xl font-bold">{bestMonth.month}</p>
            <p className="text-orange-200 text-sm">${bestMonth.sales.toLocaleString()}</p>
          </div>
          <TrendingUp className="h-8 w-8 text-orange-200" />
        </div>
      </Card>
    </div>
  );
};
