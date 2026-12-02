'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Video, FileText } from 'lucide-react';

interface ClientMeetingsTabProps {
  clientId: string;
}

export function ClientMeetingsTab({ clientId }: ClientMeetingsTabProps) {
  return (
    <div className="space-y-4">
      <Card className="p-6 text-center">
        <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Meetings & Interactions</h3>
        <p className="text-sm text-gray-600 mb-4">
          AI-powered meeting management with transcription, summaries, and action items
        </p>
        <div className="flex gap-2 justify-center">
          <Button>Schedule Meeting</Button>
          <Button variant="outline">View History</Button>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Upcoming Meetings</h4>
          <p className="text-sm text-gray-500">No upcoming meetings scheduled</p>
        </Card>

        <Card className="p-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Meeting History</h4>
          <p className="text-sm text-gray-500">No past meetings recorded</p>
        </Card>
      </div>
    </div>
  );
}
