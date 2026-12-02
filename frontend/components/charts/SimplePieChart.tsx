'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface SimplePieChartProps {
  data: Array<{ name: string; value: number }>;
  height?: number;
  colors?: string[];
  showLabels?: boolean;
  showLegend?: boolean;
}

const DEFAULT_COLORS = [
  '#111827', // gray-900 - darkest
  '#374151', // gray-700
  '#6b7280', // gray-500
  '#9ca3af', // gray-400
  '#d1d5db', // gray-300
  '#e5e7eb', // gray-200
];


export function SimplePieChart({
  data,
  height = 300,
  colors = DEFAULT_COLORS,
  showLabels = true,
  showLegend = true
}: SimplePieChartProps) {
  const renderLabel = (entry: any) => {
    if (!showLabels) return '';
    const percent = ((entry.value / data.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(0);
    return `${percent}%`;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderLabel}
          outerRadius={height / 3}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        {showLegend && (
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value) => <span className="text-xs">{value}</span>}
          />
        )}
        <Tooltip
          contentStyle={{
            fontSize: 12,
            border: '1px solid #e5e7eb',
            borderRadius: '6px'
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
