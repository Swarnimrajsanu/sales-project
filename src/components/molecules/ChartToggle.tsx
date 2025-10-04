import React from 'react';
import { Button } from '@/components/atoms/Button';
import { ChartType } from '@/types/sales';

interface ChartToggleProps {
  chartTypes: ChartType[];
  activeType: string;
  onTypeChange: (type: string) => void;
}

export const ChartToggle: React.FC<ChartToggleProps> = ({
  chartTypes,
  activeType,
  onTypeChange
}) => {
  return (
    <div className="flex gap-2 mb-6">
      {chartTypes.map((chartType) => (
        <Button
          key={chartType.type}
          variant={activeType === chartType.type ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onTypeChange(chartType.type)}
        >
          {chartType.label}
        </Button>
      ))}
    </div>
  );
};
