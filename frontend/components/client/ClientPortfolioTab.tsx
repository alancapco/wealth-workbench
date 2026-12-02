'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { SimplePieChart, PerformanceLineChart } from '@/components/charts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Users } from 'lucide-react';
import { PeerComparisonPanel } from './PeerComparisonPanel';
import { CurrencyExposureCard } from './CurrencyExposureCard';

interface ClientPortfolioTabProps {
  clientId: string;
  portfolioData?: any;
}

export function ClientPortfolioTab({ clientId, portfolioData }: ClientPortfolioTabProps) {
  const [peerPanelOpen, setPeerPanelOpen] = useState(false);

  // Sample data - will be replaced with real API data
  const allocationData = [
    { name: 'Equities', value: 45 },
    { name: 'Fixed Income', value: 35 },
    { name: 'Alternatives', value: 15 },
    { name: 'Cash', value: 5 },
  ];

  const performanceData = [
    { date: '2024-01-01', value: 7800000 },
    { date: '2024-02-01', value: 7850000 },
    { date: '2024-03-01', value: 7900000 },
    { date: '2024-04-01', value: 8100000 },
    { date: '2024-05-01', value: 8300000 },
    { date: '2024-06-01', value: 8500000 },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Performance Overview */}
      <Card className="p-4 lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Portfolio Performance</h3>
            <p className="text-sm text-gray-600">Year-to-date performance</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">+8.4%</div>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>vs Benchmark +2.1%</span>
            </div>
          </div>
        </div>
        <PerformanceLineChart data={performanceData} height={250} />
      </Card>

      {/* Asset Allocation */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-900">Current Allocation</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPeerPanelOpen(true)}
            className="gap-1 text-xs h-8"
          >
            <Users className="w-3 h-3" />
            Compare
          </Button>
        </div>
        <SimplePieChart data={allocationData} height={250} />
      </Card>

      {/* SAA Drift Analysis */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">SAA Drift Analysis</h3>
        <div className="space-y-3">
          {[
            { asset: 'Equities', target: 40, actual: 45, drift: 5 },
            { asset: 'Fixed Income', target: 40, actual: 35, drift: -5 },
            { asset: 'Alternatives', target: 15, actual: 15, drift: 0 },
            { asset: 'Cash', target: 5, actual: 5, drift: 0 },
          ].map((item, idx) => (
            <div key={idx} className="border-b border-gray-100 pb-2 last:border-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">{item.asset}</span>
                <Badge variant={Math.abs(item.drift) > 3 ? 'destructive' : 'outline'}>
                  {item.drift > 0 ? '+' : ''}{item.drift}%
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <span>Target: {item.target}%</span>
                <span>·</span>
                <span>Actual: {item.actual}%</span>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4">
          Generate Rebalancing Proposal
        </Button>
      </Card>

      {/* Currency Exposure - New integrated card */}
      <CurrencyExposureCard clientId={clientId} />

      {/* Top Holdings */}
      <Card className="p-4 lg:col-span-2">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Top Holdings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Asset</th>
                <th className="text-right p-2">Allocation</th>
                <th className="text-right p-2">Value</th>
                <th className="text-right p-2">P&L</th>
              </tr>
            </thead>
            <tbody>
              {[
                { asset: 'DBS Bank', allocation: 14.0, value: 1200000, pl: 12.3 },
                { asset: 'Malaysia Sukuk 5Y', allocation: 28.1, value: 2400000, pl: 2.1 },
                { asset: 'Singapore Govt Bond', allocation: 6.9, value: 590000, pl: 1.8 },
              ].map((holding, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="p-2 font-medium">{holding.asset}</td>
                  <td className="text-right p-2">{holding.allocation}%</td>
                  <td className="text-right p-2">${holding.value.toLocaleString()}</td>
                  <td className={`text-right p-2 font-semibold ${holding.pl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {holding.pl >= 0 ? '+' : ''}{holding.pl}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Peer Comparison Side Panel */}
      <PeerComparisonPanel
        clientId={clientId}
        clientName={portfolioData?.clientName || 'Client'}
        open={peerPanelOpen}
        onOpenChange={setPeerPanelOpen}
      />
    </div>
  );
}
