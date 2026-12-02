'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface GaugeChartProps {
  value: number; // 0-100
  size?: number;
  color?: string;
  backgroundColor?: string;
}

export function GaugeChart({
  value,
  size = 120,
  color = '#3b82f6',
  backgroundColor = '#e5e7eb'
}: GaugeChartProps) {
  const normalizedValue = Math.max(0, Math.min(100, value));

  const data = [
    { value: normalizedValue },
    { value: 100 - normalizedValue }
  ];

  return (
    <div className="relative inline-block" style={{ width: size, height: size / 2 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="100%"
            startAngle={180}
            endAngle={0}
            innerRadius="70%"
            outerRadius="100%"
            dataKey="value"
          >
            <Cell fill={color} />
            <Cell fill={backgroundColor} />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <span className="text-sm font-semibold">{Math.round(normalizedValue)}%</span>
      </div>
    </div>
  );
}
