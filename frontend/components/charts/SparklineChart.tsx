'use client';

import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface SparklineChartProps {
  data: Array<{ value: number }>;
  color?: string;
  height?: number;
}

export function SparklineChart({ data, color = '#3b82f6', height = 24 }: SparklineChartProps) {
  if (!data || data.length === 0) {
    return <div style={{ height }} className="bg-gray-100 rounded" />;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
          animationDuration={300}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
