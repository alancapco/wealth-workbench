'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface SimpleBarChartProps {
  data: Array<{ name: string; value: number }>;
  height?: number;
  color?: string;
  colors?: string[];
}

export function SimpleBarChart({
  data,
  height = 200,
  color = '#3b82f6',
  colors
}: SimpleBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11 }}
          stroke="#9ca3af"
        />
        <YAxis
          tick={{ fontSize: 11 }}
          stroke="#9ca3af"
        />
        <Tooltip
          contentStyle={{
            fontSize: 12,
            border: '1px solid #e5e7eb',
            borderRadius: '6px'
          }}
        />
        <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]}>
          {colors && data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
