'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CurrencyExposureCardProps {
  clientId: string;
}

interface CurrencyRow {
  currency: string;
  value_usd_millions: number;
  allocation_pct: number;
  holdings_count: number;
}

export function CurrencyExposureCard({ clientId }: CurrencyExposureCardProps) {
  const [data, setData] = useState<CurrencyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!clientId) return;

    setLoading(true);
    fetch(`/api/v1/demo-clients/${clientId}/currency-exposure`)
      .then(res => res.json())
      .then(response => {
        const apiData = response.data || response;
        setData(apiData.currencies || []);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [clientId]);

  if (loading) {
    return (
      <Card className="p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </Card>
    );
  }

  if (error || !data.length) {
    return null; // Don't show card if no data
  }

  const topCurrencies = expanded ? data : data.slice(0, 3);
  const maxValue = Math.max(...data.map(c => c.value_usd_millions));

  const CURRENCY_COLORS: Record<string, string> = {
    HKD: 'bg-gray-800',
    USD: 'bg-gray-700',
    SGD: 'bg-gray-600',
    EUR: 'bg-gray-500',
    GBP: 'bg-gray-400',
    CNY: 'bg-gray-500',
    JPY: 'bg-gray-400',
  };

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900">Currency Exposure</h3>
        {data.length > 3 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-gray-600 hover:text-gray-900 flex items-center gap-1"
          >
            {expanded ? (
              <>
                Show less <ChevronUp className="w-3 h-3" />
              </>
            ) : (
              <>
                Show all ({data.length}) <ChevronDown className="w-3 h-3" />
              </>
            )}
          </button>
        )}
      </div>

      <div className="space-y-3">
        {topCurrencies.map((row, idx) => (
          <div key={idx}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono text-xs">
                  {row.currency}
                </Badge>
                <span className="text-xs text-gray-600">
                  {row.holdings_count} {row.holdings_count === 1 ? 'holding' : 'holdings'}
                </span>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {row.allocation_pct.toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full ${CURRENCY_COLORS[row.currency] || 'bg-gray-400'} transition-all duration-500`}
                  style={{ width: `${(row.value_usd_millions / maxValue) * 100}%` }}
                />
              </div>
              <span className="text-xs text-gray-500 w-20 text-right">
                ${row.value_usd_millions.toFixed(1)}M
              </span>
            </div>
          </div>
        ))}
      </div>

      {!expanded && data.length > 3 && (
        <div className="mt-2 text-xs text-gray-400">
          + {data.length - 3} more {data.length - 3 === 1 ? 'currency' : 'currencies'}
        </div>
      )}
    </Card>
  );
}
