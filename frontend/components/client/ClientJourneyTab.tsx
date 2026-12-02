'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Workflow } from 'lucide-react';

interface ClientJourneyTabProps {
  clientId: string;
}

export function ClientJourneyTab({ clientId }: ClientJourneyTabProps) {
  return (
    <div className="space-y-4">
      <Card className="p-6 text-center">
        <Workflow className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Consolidated Journey Workflow</h3>
        <p className="text-sm text-gray-600 mb-4">
          All 6 journey stages (Discover, Advice, Execute, Approve, Service, Complete) in one place with progressive disclosure
        </p>
        <Button>Open Journey Workspace</Button>
      </Card>

      <div className="text-sm text-gray-500 text-center">
        This will contain the consolidated 6-stage journey workflow with expandable sections
      </div>
    </div>
  );
}
