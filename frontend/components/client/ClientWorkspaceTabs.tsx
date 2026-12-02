'use client';

import { ReactNode } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  User,
  TrendingUp,
  Workflow,
  Calendar,
  FileText,
  CheckCircle2
} from 'lucide-react';

interface JourneyStage {
  id: string;
  label: string;
  completed: boolean;
  progress: number;
}

interface ClientWorkspaceTabsProps {
  clientId: string;
  clientName: string;
  currentStage?: string;
  overviewTab: ReactNode;
  portfolioTab: ReactNode;
  journeyTab: ReactNode;
  meetingsTab: ReactNode;
  documentsTab: ReactNode;
}

const JOURNEY_STAGES: JourneyStage[] = [
  { id: 'discover', label: 'Discover', completed: true, progress: 100 },
  { id: 'advice', label: 'Advice', completed: false, progress: 68 },
  { id: 'execute', label: 'Execute', completed: false, progress: 0 },
  { id: 'approve', label: 'Approve', completed: false, progress: 0 },
  { id: 'service', label: 'Service', completed: false, progress: 0 },
  { id: 'complete', label: 'Complete', completed: false, progress: 0 },
];

function JourneyProgressBar({ stages = JOURNEY_STAGES, currentStage }: { stages?: JourneyStage[]; currentStage?: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900">Wealth Journey Progress</h3>
        <Badge variant="outline" className="text-xs">
          Stage {stages.findIndex(s => !s.completed) + 1} of {stages.length}
        </Badge>
      </div>

      {/* Journey stages */}
      <div className="flex items-center justify-between mb-2">
        {stages.map((stage, idx) => (
          <div key={stage.id} className="flex flex-col items-center flex-1">
            <div className={`
              w-10 h-10 rounded-full flex items-center justify-center mb-1 font-semibold text-xs
              ${stage.completed
                ? 'bg-green-500 text-white'
                : stage.progress > 0
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-500'}
            `}>
              {stage.completed ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
            </div>
            <div className="text-[10px] text-center font-medium text-gray-700">
              {stage.label}
            </div>
            {stage.progress > 0 && stage.progress < 100 && (
              <div className="text-[9px] text-gray-500 mt-0.5">
                {stage.progress}%
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Progress line */}
      <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden mt-3">
        <div
          className="absolute h-full bg-blue-500 transition-all duration-300"
          style={{
            width: `${(stages.filter(s => s.completed).length / stages.length) * 100}%`
          }}
        />
      </div>

      {/* Current stage info */}
      <div className="mt-3 text-xs text-gray-600">
        Current Stage: <span className="font-semibold">
          {stages.find(s => s.progress > 0 && s.progress < 100)?.label || 'Complete'}
        </span>
        {' · '}Time in stage: <span className="font-semibold">3 days</span>
        {' · '}Avg: <span className="font-semibold">5 days</span>
      </div>
    </div>
  );
}

export function ClientWorkspaceTabs({
  clientId,
  clientName,
  currentStage,
  overviewTab,
  portfolioTab,
  journeyTab,
  meetingsTab,
  documentsTab
}: ClientWorkspaceTabsProps) {
  return (
    <div className="space-y-4">
      {/* Journey Progress Bar - Always visible */}
      <JourneyProgressBar currentStage={currentStage} />

      {/* Tabbed Content */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-4">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="portfolio" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span className="hidden sm:inline">Portfolio</span>
          </TabsTrigger>
          <TabsTrigger value="journey" className="flex items-center gap-2">
            <Workflow className="w-4 h-4" />
            <span className="hidden sm:inline">Journey</span>
          </TabsTrigger>
          <TabsTrigger value="meetings" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Meetings</span>
          </TabsTrigger>
          <TabsTrigger value="documents" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Documents</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {overviewTab}
        </TabsContent>

        <TabsContent value="portfolio" className="space-y-4">
          {portfolioTab}
        </TabsContent>

        <TabsContent value="journey" className="space-y-4">
          {journeyTab}
        </TabsContent>

        <TabsContent value="meetings" className="space-y-4">
          {meetingsTab}
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          {documentsTab}
        </TabsContent>
      </Tabs>
    </div>
  );
}
