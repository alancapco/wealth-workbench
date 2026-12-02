'use client';

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface PerformanceLineChartProps {
  data: Array<{ date: string; value: number; benchmark?: number }>;
  height?: number;
  showBenchmark?: boolean;
}

export function PerformanceLineChart({
  data,
  height = 300,
  showBenchmark = false
}: PerformanceLineChartProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formatValue = (value: number) => {
    return `$${(value / 1000000).toFixed(1)}M`;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11 }}
          stroke="#9ca3af"
          tickFormatter={formatDate}
        />
        <YAxis
          tick={{ fontSize: 11 }}
          stroke="#9ca3af"
          tickFormatter={formatValue}
        />
        <Tooltip
          contentStyle={{
            fontSize: 12,
            border: '1px solid #e5e7eb',
            borderRadius: '6px'
          }}
          labelFormatter={(label: any) => {
            if (typeof label === 'string') {
              return formatDate(label);
            }
            return label;
          }}
          formatter={(value: any) => {
            if (typeof value === 'number') {
              return [formatValue(value), 'Portfolio'];
            }
            return [value, 'Portfolio'];
          }}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={false}
          animationDuration={300}
        />
        {showBenchmark && (
          <Line
            type="monotone"
            dataKey="benchmark"
            stroke="#9ca3af"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            animationDuration={300}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}
