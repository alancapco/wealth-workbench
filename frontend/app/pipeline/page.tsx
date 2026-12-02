'use client';

import React, { useEffect, useState } from 'react';
import { PageShell, Card, Button, Loading, ErrorState } from '@/components/ui/WorkbenchUI';
import { get, post } from '@/lib/endpoints';

export default function PipelinePage() {
  const [payload, setPayload] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  const loadPipeline = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await get('/journey/pipeline');
      setPayload(result.data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load pipeline');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPipeline();
  }, []);

  const advanceOpportunity = async (id: string) => {
    try {
      await post(`/journey/pipeline/${id}/advance`);
      await loadPipeline();
    } catch (err: any) {
      setError(err?.message || 'Failed to advance opportunity');
    }
  };

  return (
    <PageShell wide>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Sales Pipeline</h1>
        <p className="text-sm text-gray-600 mt-1">
          Book-level opportunity tracking across all clients
        </p>
      </div>

      {error && <ErrorState error={error} />}
      {loading && <Loading />}

      {payload && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Weighted Forecast:</span> USD{' '}
              {payload.forecast_usd?.toLocaleString() || '0'}
            </div>
            <Button onClick={loadPipeline} variant="secondary">
              Refresh
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {(payload.stages || []).map((stageName: string) => (
              <Card key={stageName} title={stageName.replaceAll('_', ' ')}>
                <div className="space-y-3">
                  {(payload.board?.[stageName] || []).length === 0 ? (
                    <p className="text-sm text-gray-400 italic">No opportunities</p>
                  ) : (
                    (payload.board?.[stageName] || []).map((opportunity: any) => (
                      <div
                        key={opportunity.id}
                        className="border border-gray-200 rounded-lg p-3 bg-white hover:shadow-md transition-shadow"
                      >
                        <div className="font-medium text-sm text-gray-900 mb-1">
                          {opportunity.client_name}
                        </div>
                        <div className="text-sm text-gray-600 mb-2">
                          {opportunity.title}
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                          <span>USD {opportunity.value_usd?.toLocaleString()}</span>
                          <span className="font-medium">{opportunity.probability_pct}%</span>
                        </div>
                        <Button
                          variant="secondary"
                          onClick={() => advanceOpportunity(opportunity.id)}
                          className="w-full text-sm"
                        >
                          Advance →
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </PageShell>
  );
}
