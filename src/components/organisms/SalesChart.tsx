import React, { useState } from 'react';
import { BarChart } from '@/components/molecules/BarChart';
import { LineChart } from '@/components/molecules/LineChart';
import { PieChart } from '@/components/molecules/PieChart';
import { ChartToggle } from '@/components/molecules/ChartToggle';
import { Card } from '@/components/atoms/Card';
import { SalesData, ChartType } from '@/types/sales';

interface SalesChartProps {
  data: SalesData[];
  title?: string;
}

const chartTypes: ChartType[] = [
  { type: 'bar', label: 'Bar Chart' },
  { type: 'line', label: 'Line Chart' },
  { type: 'pie', label: 'Pie Chart' }
];

export const SalesChart: React.FC<SalesChartProps> = ({ data, title = 'Sales Data' }) => {
  const [activeChartType, setActiveChartType] = useState<string>('bar');

  const renderChart = () => {
    switch (activeChartType) {
      case 'bar':
        return <BarChart data={data} />;
      case 'line':
        return <LineChart data={data} />;
      case 'pie':
        return <PieChart data={data} />;
      default:
        return <BarChart data={data} />;
    }
  };

  return (
    <Card title={title}>
      <ChartToggle
        chartTypes={chartTypes}
        activeType={activeChartType}
        onTypeChange={setActiveChartType}
      />
      {renderChart()}
    </Card>
  );
};
