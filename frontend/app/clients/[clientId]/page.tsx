'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { endpoints } from '@/lib/endpoints';
import { PageShell, PageHeader, Loading, ErrorState } from '@/components/ui/WorkbenchUI';
import FamilyGraphPanel from '@/components/FamilyGraphPanel';
import {
  ClientWorkspaceTabs,
  ClientOverviewTab,
  ClientPortfolioTab,
  ClientJourneyTab,
  ClientMeetingsTab,
  ClientDocumentsTab
} from '@/components/client';
import { money } from '@/lib/format';

export default function ClientDetailPage() {
  const params = useParams();
  const clientId = String(params?.clientId || '');
  const [client, setClient] = useState<any>(null);
  const [error, setError] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    endpoints.clients.detail(clientId)
      .then((r: any) => { setClient(r.data?.client); setError(null); })
      .catch((e) => setError(e))
      .finally(() => setLoading(false));
  };

  useEffect(load, [clientId]);

  // Sample data for overview tab (will be replaced with real API data)
  const sampleGoals = [
    {
      id: '1',
      name: 'Education Fund',
      target: 2,
      current: 1.56,
      progress: 78,
      status: 'on-track' as const
    },
    {
      id: '2',
      name: 'Property Investment',
      target: 1.5,
      current: 0.78,
      progress: 52,
      status: 'needs-boost' as const
    },
    {
      id: '3',
      name: 'Retirement',
      target: 15,
      current: 6.2,
      progress: 41,
      status: 'ahead' as const
    }
  ];

  const sampleAlerts = [
    {
      id: '1',
      severity: 'high' as const,
      title: 'RPQ Expired',
      description: 'RPQ expired 3 days ago - blocks new orders',
      action: 'Schedule Review'
    },
    {
      id: '2',
      severity: 'medium' as const,
      title: 'SAA Drift',
      description: 'Fixed Income allocation 5% below target',
      action: 'Generate Rebalance'
    }
  ];

  const sampleActivity = [
    {
      id: '1',
      timestamp: 'Today 2:30 PM',
      title: 'Portfolio rebalancing proposed',
      description: 'Impact: -2.3% drift → -0.8% drift'
    },
    {
      id: '2',
      timestamp: 'Dec 1, 10:15 AM',
      title: 'Meeting completed',
      description: 'Annual review - 45 min, AI summary ready'
    }
  ];

  return (
    <PageShell>
      <PageHeader
        title={client?.name || 'Client Detail'}
        description={client ? `${client.region} · ${client.risk_profile} · ${money(client.aum_usd_millions)}M AUM` : 'Loading client information...'}
      />

      {loading ? (
        <Loading label="Loading client data…" />
      ) : error ? (
        <ErrorState error={error} onRetry={load} />
      ) : !client ? (
        <div className="text-center py-8 text-gray-500">Client not found</div>
      ) : (
        <ClientWorkspaceTabs
          clientId={clientId}
          clientName={client.name}
          currentStage="advice"
          overviewTab={
            <ClientOverviewTab
              client={client}
              riskScore={32}
              goals={sampleGoals}
              alerts={sampleAlerts}
              recentActivity={sampleActivity}
              familyGraphComponent={
                <div className="h-48">
                  <FamilyGraphPanel clientId={clientId} />
                </div>
              }
            />
          }
          portfolioTab={<ClientPortfolioTab clientId={clientId} />}
          journeyTab={<ClientJourneyTab clientId={clientId} />}
          meetingsTab={<ClientMeetingsTab clientId={clientId} />}
          documentsTab={<ClientDocumentsTab clientId={clientId} />}
        />
      )}
    </PageShell>
  );
}
