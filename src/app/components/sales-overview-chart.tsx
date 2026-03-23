import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp } from 'lucide-react';

type TimePeriod = 'week' | 'month' | 'year';

// Mock data for different time periods
const weekData = [
  { name: 'Mon', revenue: 3200 },
  { name: 'Tue', revenue: 4100 },
  { name: 'Wed', revenue: 3800 },
  { name: 'Thu', revenue: 4500 },
  { name: 'Fri', revenue: 5200 },
  { name: 'Sat', revenue: 6800 },
  { name: 'Sun', revenue: 4200 },
];

const monthData = [
  { name: 'Week 1', revenue: 18500 },
  { name: 'Week 2', revenue: 21200 },
  { name: 'Week 3', revenue: 19800 },
  { name: 'Week 4', revenue: 23400 },
];

const yearData = [
  { name: 'Jan', revenue: 28800 },
  { name: 'Feb', revenue: 32400 },
  { name: 'Mar', revenue: 35200 },
  { name: 'Apr', revenue: 31800 },
  { name: 'May', revenue: 38400 },
  { name: 'Jun', revenue: 42100 },
  { name: 'Jul', revenue: 39600 },
  { name: 'Aug', revenue: 43200 },
  { name: 'Sep', revenue: 41800 },
  { name: 'Oct', revenue: 45600 },
  { name: 'Nov', revenue: 48200 },
  { name: 'Dec', revenue: 52400 },
];

const dataMap = {
  week: weekData,
  month: monthData,
  year: yearData,
};

const periodLabels = {
  week: 'This Week',
  month: 'This Month',
  year: 'This Year',
};

const comparisonData = {
  week: { change: '+12%', label: 'vs last week' },
  month: { change: '+8%', label: 'vs last month' },
  year: { change: '+24%', label: 'vs last year' },
};

export function SalesOverviewChart() {
  const [period, setPeriod] = useState<TimePeriod>('month');
  
  const data = dataMap[period];
  const comparison = comparisonData[period];
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">Sales Overview</h3>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xl sm:text-2xl font-bold text-gray-900">₱{totalRevenue.toLocaleString()}</span>
            <span className="text-xs sm:text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {comparison.change} {comparison.label}
            </span>
          </div>
        </div>

        {/* Period Filter */}
        <div className="bg-gray-100 rounded-lg p-1 flex gap-1 w-full sm:w-auto">
          <button
            onClick={() => setPeriod('week')}
            className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              period === 'week'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setPeriod('month')}
            className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              period === 'month'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => setPeriod('year')}
            className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              period === 'year'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Year
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%" minHeight={256}>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#9ca3af"
              tick={{ fill: '#6b7280' }}
              tickLine={false}
              axisLine={{ stroke: '#e5e7eb' }}
              style={{ fontSize: '12px', fontWeight: 500 }}
            />
            <YAxis 
              stroke="#9ca3af"
              tick={{ fill: '#6b7280' }}
              tickLine={false}
              axisLine={{ stroke: '#e5e7eb' }}
              style={{ fontSize: '12px', fontWeight: 500 }}
              tickFormatter={(value) => `₱${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '12px',
                padding: '12px 16px',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
              }}
              labelStyle={{
                color: '#f9fafb',
                fontWeight: 600,
                marginBottom: '4px',
              }}
              itemStyle={{
                color: '#10b981',
                fontWeight: 600,
                fontSize: '16px',
              }}
              formatter={(value: number) => [`₱${value.toLocaleString()}`, 'Revenue']}
              cursor={{ stroke: '#10b981', strokeWidth: 1, strokeDasharray: '5 5' }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#10b981"
              strokeWidth={3}
              fill="url(#colorRevenue)"
              dot={{ 
                fill: '#fff', 
                stroke: '#10b981', 
                strokeWidth: 3, 
                r: 5,
                filter: 'drop-shadow(0 2px 4px rgba(16, 185, 129, 0.3))'
              }}
              activeDot={{ 
                r: 8, 
                fill: '#10b981',
                stroke: '#fff',
                strokeWidth: 3,
                filter: 'drop-shadow(0 4px 8px rgba(16, 185, 129, 0.5))'
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}