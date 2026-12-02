'use client';

import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { SparklineChart } from '@/components/charts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    label: string;
    isPositive?: boolean;
  };
  sparklineData?: Array<{ value: number }>;
  icon?: ReactNode;
  className?: string;
}

export function KPICard({
  title,
  value,
  trend,
  sparklineData,
  icon,
  className
}: KPICardProps) {
  return (
    <Card className={cn('p-4', className)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {value}
          </p>
        </div>
        {icon && (
          <div className="ml-2 p-2 bg-blue-50 rounded-lg">
            {icon}
          </div>
        )}
      </div>

      {trend && (
        <div className="flex items-center gap-1 text-xs">
          {trend.isPositive !== false ? (
            <TrendingUp className="w-3 h-3 text-green-600" />
          ) : (
            <TrendingDown className="w-3 h-3 text-red-600" />
          )}
          <span className={cn(
            'font-semibold',
            trend.isPositive !== false ? 'text-green-600' : 'text-red-600'
          )}>
            {trend.isPositive !== false ? '+' : ''}{trend.value}%
          </span>
          <span className="text-gray-500 ml-1">{trend.label}</span>
        </div>
      )}

      {sparklineData && sparklineData.length > 0 && (
        <div className="mt-3">
          <SparklineChart
            data={sparklineData}
            height={32}
            color={trend?.isPositive !== false ? '#10b981' : '#ef4444'}
          />
        </div>
      )}
    </Card>
  );
}
