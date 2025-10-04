import React from 'react';
import { Input } from '@/components/atoms/Input';
import { Button } from '@/components/atoms/Button';
import { FilterOptions } from '@/types/sales';

interface FilterControlsProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onReset: () => void;
}

export const FilterControls: React.FC<FilterControlsProps> = ({
  filters,
  onFiltersChange,
  onReset
}) => {
  const handleMinSalesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    onFiltersChange({ ...filters, minSales: value });
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 2024;
    onFiltersChange({ ...filters, year: value });
  };

  return (
    <div className="flex flex-wrap gap-4 items-end mb-6">
      <div className="flex-1 min-w-48">
        <Input
          label="Minimum Sales Threshold"
          type="number"
          value={filters.minSales}
          onChange={handleMinSalesChange}
          placeholder="Enter minimum sales amount"
        />
      </div>
      <div className="flex-1 min-w-32">
        <Input
          label="Year"
          type="number"
          value={filters.year}
          onChange={handleYearChange}
          placeholder="2024"
          min="2022"
          max="2024"
        />
      </div>
      <Button onClick={onReset} variant="secondary">
        Reset Filters
      </Button>
    </div>
  );
};
