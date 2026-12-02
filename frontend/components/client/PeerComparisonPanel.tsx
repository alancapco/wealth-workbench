'use client';

import { useEffect, useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { SimplePieChart } from '@/components/charts';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { endpoints } from '@/lib/endpoints';

interface PeerComparisonPanelProps {
  clientId: string;
  clientName?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface AllocationRow {
  asset_class: string;
  allocation_pct: number;
}

interface PeerComparisonData {
  client_id: string;
  client_name: string;
  your_allocation: AllocationRow[];
  peer_avg_allocation: AllocationRow[];
  peer_count: number;
  comparison_notes: string[];
}

export function PeerComparisonPanel({
  clientId,
  clientName = 'Client',
  open,
  onOpenChange
}: PeerComparisonPanelProps) {
  const [data, setData] = useState<PeerComparisonData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (open && clientId) {
      setLoading(true);
      setError(false);

      fetch(`/api/v1/demo-clients/${clientId}/investors-like-me`)
        .then(res => res.json())
        .then(response => {
          const apiData = response.data || response;
          setData(apiData);
        })
        .catch(() => setError(true))
        .finally(() => setLoading(false));
    }
  }, [open, clientId]);

  const getDifference = (yourPct: number, peerPct: number) => {
    const diff = yourPct - peerPct;
    return {
      value: diff,
      icon: diff > 2 ? TrendingUp : diff < -2 ? TrendingDown : Minus,
      color: diff > 2 ? 'text-orange-600' : diff < -2 ? 'text-blue-600' : 'text-gray-400',
      label: Math.abs(diff) < 2 ? 'Similar' : diff > 0 ? 'Overweight' : 'Underweight'
    };
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Compare {clientName} to Peers</SheetTitle>
          <SheetDescription>
            {data?.peer_count ?
              `Comparing against ${data.peer_count} similar investors` :
              'Portfolio allocation comparison with similar risk profile and AUM'
            }
          </SheetDescription>
        </SheetHeader>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-2"></div>
              <p className="text-sm text-gray-600">Loading peer data...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
            <p className="text-sm text-red-800">Failed to load peer comparison data</p>
          </div>
        )}

        {!loading && !error && data && (
          <div className="mt-6 space-y-6">
            {/* Side-by-side pie charts */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-xs font-semibold text-gray-700 mb-3 text-center">Your Allocation</h4>
                <SimplePieChart
                  data={data.your_allocation.map(item => ({
                    name: item.asset_class,
                    value: item.allocation_pct
                  }))}
                  height={180}
                />
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-xs font-semibold text-gray-700 mb-3 text-center">Peer Average</h4>
                <SimplePieChart
                  data={data.peer_avg_allocation.map(item => ({
                    name: item.asset_class,
                    value: item.allocation_pct
                  }))}
                  height={180}
                />
              </div>
            </div>

            {/* Detailed comparison table */}
            <div className="border rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-4 py-2 border-b">
                <h4 className="text-sm font-semibold text-gray-900">Detailed Comparison</h4>
              </div>
              <div className="divide-y">
                {data.your_allocation.map((yourItem, idx) => {
                  const peerItem = data.peer_avg_allocation.find(
                    p => p.asset_class === yourItem.asset_class
                  );
                  const peerPct = peerItem?.allocation_pct || 0;
                  const diff = getDifference(yourItem.allocation_pct, peerPct);
                  const DiffIcon = diff.icon;

                  return (
                    <div key={idx} className="px-4 py-3 hover:bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">
                          {yourItem.asset_class}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn("gap-1", diff.color)}
                        >
                          <DiffIcon className="w-3 h-3" />
                          {diff.label}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-gray-500">You:</span>
                          <span className="ml-1 font-semibold text-gray-900">
                            {yourItem.allocation_pct.toFixed(1)}%
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">Peers:</span>
                          <span className="ml-1 font-semibold text-gray-900">
                            {peerPct.toFixed(1)}%
                          </span>
                        </div>
                        <div className="text-right">
                          <span className={cn("font-semibold", diff.color)}>
                            {diff.value > 0 ? '+' : ''}{diff.value.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Insights */}
            {data.comparison_notes && data.comparison_notes.length > 0 && (
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Insights</h4>
                <ul className="space-y-1">
                  {data.comparison_notes.map((note, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-blue-600 mt-0.5">•</span>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Disclaimer */}
            <p className="text-xs text-gray-500 leading-relaxed">
              Peer data is anonymized and aggregated. Comparison based on similar risk profile and AUM range (±50%).
              Data shown for informational purposes only.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
