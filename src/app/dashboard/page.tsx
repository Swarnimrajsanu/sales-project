'use client';

import { Card } from '@/components/atoms/Card';
import { FilterControls } from '@/components/molecules/FilterControls';
import { SalesChart } from '@/components/organisms/SalesChart';
import { SalesStats } from '@/components/organisms/SalesStats';
import { DashboardLayout } from '@/components/templates/DashboardLayout';
import { getAllSalesData, getFilteredSalesData } from '@/data/mockData';
import { FilterOptions } from '@/types/sales';
import { useMemo, useState } from 'react';

export default function DashboardPage() {
  const [filters, setFilters] = useState<FilterOptions>({
    minSales: 0,
    year: 2024
  });

  const allSalesData = getAllSalesData();
  
  const filteredData = useMemo(() => {
    return getFilteredSalesData(filters.minSales, filters.year);
  }, [filters]);

  const currentYearData = filteredData[0]?.monthlyData || [];

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({ minSales: 0, year: 2024 });
  };

  return (
    <DashboardLayout
      filters={filters}
      onFiltersChange={handleFiltersChange}
      onResetFilters={handleResetFilters}
    >
      {/* Filter Controls */}
      <FilterControls
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onReset={handleResetFilters}
      />

      {/* Sales Statistics */}
      <SalesStats data={allSalesData} />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Current Year Chart */}
        <SalesChart
          data={currentYearData}
          title={`Sales Data for ${filters.year}`}
        />

        {/* Year Comparison */}
        <Card title="Year-over-Year Comparison">
          <div className="space-y-4">
            {allSalesData.map((yearData) => (
              <div key={yearData.year} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-semibold text-gray-900">{yearData.year}</h4>
                  <p className="text-sm text-gray-600">
                    {yearData.monthlyData.length} months of data
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-600">
                    ${yearData.totalSales.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500">Total Sales</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Data Table */}
      <Card title="Monthly Sales Breakdown">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Month
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sales
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Year
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentYearData.map((month, index) => (
                <tr key={`${month.year}-${month.month}`} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {month.month}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${month.sales.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {month.year}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      month.sales >= 300000 
                        ? 'bg-green-100 text-green-800' 
                        : month.sales >= 200000 
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {month.sales >= 300000 ? 'High' : month.sales >= 200000 ? 'Medium' : 'Low'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  );
}
