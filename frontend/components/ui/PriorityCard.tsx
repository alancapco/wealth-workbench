'use client';

import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AlertTriangle, Clock } from 'lucide-react';

interface PriorityCardProps {
  title: string;
  clientName: string;
  description: string;
  urgency: 'high' | 'medium' | 'low';
  metadata?: Array<{ label: string; value: string }>;
  actions?: Array<{ label: string; onClick: () => void }>;
  onClick?: () => void;
}

const urgencyConfig = {
  high: {
    badge: 'destructive' as const,
    icon: <AlertTriangle className="w-4 h-4" />,
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
  },
  medium: {
    badge: 'default' as const,
    icon: <Clock className="w-4 h-4" />,
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  low: {
    badge: 'outline' as const,
    icon: null,
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
};

export function PriorityCard({
  title,
  clientName,
  description,
  urgency,
  metadata,
  actions,
  onClick
}: PriorityCardProps) {
  const config = urgencyConfig[urgency];

  return (
    <Card
      className={cn(
        'p-4 border-l-4 cursor-pointer hover:shadow-md transition-shadow',
        config.bgColor,
        config.borderColor
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant={config.badge} className="uppercase text-[10px] h-5">
              {urgency}
            </Badge>
            {config.icon}
            <span className="text-sm font-semibold text-gray-900">{clientName}</span>
          </div>
          <h3 className="text-base font-bold text-gray-900">{title}</h3>
        </div>
      </div>

      <p className="text-sm text-gray-700 mb-3">{description}</p>

      {metadata && metadata.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-3 text-xs">
          {metadata.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1">
              <span className="text-gray-500">{item.label}:</span>
              <span className="font-semibold text-gray-900">{item.value}</span>
            </div>
          ))}
        </div>
      )}

      {actions && actions.length > 0 && (
        <div className="flex gap-2">
          {actions.map((action, idx) => (
            <Button
              key={idx}
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                action.onClick();
              }}
              className="text-xs h-7"
            >
              {action.label}
            </Button>
          ))}
        </div>
      )}
    </Card>
  );
}
