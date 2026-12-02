'use client';

import React, { useEffect, useState } from 'react';
import { Card, Button, Loading, ErrorState } from '@/components/ui/WorkbenchUI';
import { Badge } from '@/components/ui/badge';
import { get } from '@/lib/endpoints';

interface StageCompletionData {
  stage: string;
  client_id: string;
  client_name: string;
  completion_pct: number;
  can_proceed: boolean;
  completed_items: string[];
  incomplete_items: string[];
  next_actions: string[];
  total_gaps: number;
  critical_gaps: number;
}

interface StageCompletionCardProps {
  clientId: string;
  stage: string;
  onProceed?: () => void;
}

export function StageCompletionCard({ clientId, stage, onProceed }: StageCompletionCardProps) {
  const [data, setData] = useState<StageCompletionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCompletion = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await get(`/journey/clients/${clientId}/stage-completion`, { stage });
        setData(result.data);
      } catch (err: any) {
        setError(err?.message || 'Failed to load stage completion');
      } finally {
        setLoading(false);
      }
    };

    if (clientId && stage) {
      fetchCompletion();
    }
  }, [clientId, stage]);

  if (loading) return <Card title="Stage Progress"><Loading /></Card>;
  if (error) return <Card title="Stage Progress"><ErrorState error={error} /></Card>;
  if (!data) return null;

  const getStatusColor = () => {
    if (data.completion_pct >= 90) return 'bg-green-500';
    if (data.completion_pct >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusText = () => {
    if (data.can_proceed) return 'Ready to proceed';
    if (data.completion_pct >= 50) return 'In progress';
    return 'Needs attention';
  };

  return (
    <Card title={`${data.stage} Stage Progress`}>
      <div className="space-y-4">
        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              {data.completion_pct}% Complete
            </span>
            <Badge variant={data.can_proceed ? 'default' : 'secondary'}>
              {getStatusText()}
            </Badge>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className={`h-2.5 rounded-full transition-all ${getStatusColor()}`}
              style={{ width: `${data.completion_pct}%` }}
            />
          </div>
        </div>

        {/* Completed Items */}
        {data.completed_items.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">✓ Completed</h4>
            <ul className="space-y-1">
              {data.completed_items.map((item, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Incomplete Items */}
        {data.incomplete_items.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">
              ⚠️ Needs Attention
              {data.critical_gaps > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {data.critical_gaps} critical
                </Badge>
              )}
            </h4>
            <ul className="space-y-1">
              {data.incomplete_items.map((item, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start">
                  <span className="text-red-600 mr-2">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Next Actions */}
        {data.next_actions.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">📋 Next Steps</h4>
            <ul className="space-y-1">
              {data.next_actions.map((action, index) => (
                <li key={index} className="text-sm text-blue-600 flex items-start">
                  <span className="mr-2">→</span>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Proceed Button */}
        {data.can_proceed && onProceed && (
          <div className="pt-2 border-t">
            <Button onClick={onProceed} className="w-full">
              Complete Stage & Continue →
            </Button>
          </div>
        )}

        {!data.can_proceed && data.incomplete_items.length > 0 && (
          <div className="pt-2 border-t">
            <p className="text-xs text-gray-500 text-center">
              Complete the requirements above to proceed to the next stage
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
