# Sales Dashboard

A modern, responsive sales dashboard built with Next.js 15, TypeScript, and Tailwind CSS. This application demonstrates atomic design principles and provides comprehensive sales data visualization for 2022, 2023, and 2024.

## 🚀 Features

### Core Functionality
- **Interactive Charts**: Bar, Line, and Pie charts using Recharts library
- **Sales Data Visualization**: Mock data for 2022, 2023, and 2024 with realistic sales patterns
- **Custom Filtering**: Filter data by minimum sales threshold and year
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean, professional interface with gradient cards and smooth animations

### Advanced Features
- **Multiple Chart Types**: Toggle between Bar, Line, and Pie charts
- **Real-time Filtering**: Dynamic data filtering with instant updates
- **Sales Statistics**: Key metrics including growth rate, average monthly sales, and best performing month
- **Data Table**: Detailed monthly breakdown with status indicators
- **Year-over-Year Comparison**: Side-by-side comparison of different years

## 🏗️ Architecture

This project follows **Atomic Design Principles** with a well-structured component hierarchy:

```
src/
├── components/
│   ├── atoms/           # Basic building blocks
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Card.tsx
│   ├── molecules/       # Simple component groups
│   │   ├── BarChart.tsx
│   │   ├── LineChart.tsx
│   │   ├── PieChart.tsx
│   │   ├── ChartToggle.tsx
│   │   └── FilterControls.tsx
│   ├── organisms/       # Complex component groups
│   │   ├── SalesChart.tsx
│   │   └── SalesStats.tsx
│   └── templates/       # Page-level layouts
│       └── DashboardLayout.tsx
├── data/
│   └── mockData.ts      # Sales data and utility functions
├── types/
│   └── sales.ts         # TypeScript type definitions
└── utils/
    └── cn.ts            # Utility functions
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## 📊 Data Structure

The application uses realistic mock sales data with the following structure:

```typescript
interface SalesData {
  month: string;
  sales: number;
  year: number;
}

interface YearlySalesData {
  year: number;
  totalSales: number;
  monthlyData: SalesData[];
}
```

### Sample Data
- **2022**: $2.45M total sales
- **2023**: $3.12M total sales (27.3% growth)
- **2024**: $3.84M total sales (23.1% growth)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sales-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Usage

### Dashboard Features

1. **Filter Controls**
   - Set minimum sales threshold to filter data
   - Select specific year (2022, 2023, 2024)
   - Reset filters to default values

2. **Chart Visualization**
   - Switch between Bar, Line, and Pie charts
   - Interactive tooltips with formatted values
   - Responsive design for all screen sizes

3. **Sales Statistics**
   - Total sales for selected year
   - Growth rate compared to previous year
   - Average monthly sales
   - Best performing month

4. **Data Table**
   - Monthly sales breakdown
   - Color-coded performance indicators
   - Sortable and filterable data

### Component Usage

```tsx
// Using the SalesChart component
<SalesChart 
  data={monthlyData} 
  title="Sales Data for 2024" 
/>

// Using filter controls
<FilterControls
  filters={filters}
  onFiltersChange={handleFiltersChange}
  onReset={handleReset}
/>
```

## 🎨 Customization

### Adding New Chart Types
1. Create a new chart component in `src/components/molecules/`
2. Add the chart type to the `ChartType` interface
3. Update the `SalesChart` component to include the new type

### Modifying Data
1. Update `src/data/mockData.ts` with new sales data
2. Modify the data structure in `src/types/sales.ts` if needed
3. Update components to handle new data fields

### Styling
- All styles use Tailwind CSS classes
- Custom colors and themes can be added to `tailwind.config.js`
- Component-specific styles are defined inline with the `cn` utility

## 🔧 Development

### Project Structure
- **Atomic Design**: Components are organized by complexity and reusability
- **TypeScript**: Full type safety throughout the application
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance**: Optimized with Next.js 15 features

### Key Components

#### Atoms
- `Button`: Reusable button component with variants
- `Input`: Form input with label and error handling
- `Card`: Container component for content sections

#### Molecules
- `BarChart`, `LineChart`, `PieChart`: Individual chart components
- `ChartToggle`: Chart type selection buttons
- `FilterControls`: Filter input controls

#### Organisms
- `SalesChart`: Complete chart with toggle functionality
- `SalesStats`: Statistics cards with key metrics

#### Templates
- `DashboardLayout`: Main page layout with header and footer

## 📈 Future Enhancements

- **API Integration**: Replace mock data with real API calls
- **Data Export**: Export charts and data to PDF/Excel
- **Advanced Filtering**: Date range picker, category filters
- **Real-time Updates**: WebSocket integration for live data
- **User Authentication**: Login system for different user roles
- **Dark Mode**: Theme switching capability
- **Mobile App**: React Native version

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Recharts](https://recharts.org/) for beautiful chart components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Lucide React](https://lucide.dev/) for beautiful icons

---

**Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS**