'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { get } from '@/lib/endpoints';

type JourneyStage = 'engage' | 'discover' | 'recommend' | 'act' | 'approvals' | 'service';

interface StageConfig {
  key: JourneyStage;
  label: string;
  href: string;
}

const JOURNEY_STAGES: StageConfig[] = [
  { key: 'engage', label: 'Engage', href: '/journey' },
  { key: 'discover', label: 'Discover', href: '/journey/discover' },
  { key: 'recommend', label: 'Recommend', href: '/journey/recommend' },
  { key: 'act', label: 'Act', href: '/journey/act' },
  { key: 'approvals', label: 'Approvals', href: '/journey/approvals' },
  { key: 'service', label: 'Service', href: '/journey/service' },
];

interface JourneyProgressStepperProps {
  currentStage: JourneyStage;
  completedStages?: JourneyStage[];
  stageCompletionPct?: Partial<Record<JourneyStage, number>>;
  clientId?: string;
}

export function JourneyProgressStepper({
  currentStage,
  completedStages = [],
  stageCompletionPct = {},
  clientId,
}: JourneyProgressStepperProps) {
  const currentIndex = JOURNEY_STAGES.findIndex(s => s.key === currentStage);
  const [currentStageCanProceed, setCurrentStageCanProceed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch completion status for current stage to determine if next stage is unlocked
    const fetchCompletion = async () => {
      if (!clientId) {
        setCurrentStageCanProceed(true); // No client context, allow navigation
        return;
      }

      setLoading(true);
      try {
        const result = await get(`/journey/clients/${clientId}/stage-completion`, {
          stage: currentStage.toUpperCase(),
        });
        setCurrentStageCanProceed(result.data?.can_proceed || false);
      } catch (err) {
        console.warn('Failed to fetch stage completion:', err);
        setCurrentStageCanProceed(false);
      } finally {
        setLoading(false);
      }
    };

    fetchCompletion();
  }, [clientId, currentStage]);

  const getStageStatus = (index: number, stageKey: JourneyStage): 'complete' | 'current' | 'unlocked' | 'locked' => {
    // Completed stages (explicitly marked or before current)
    if (completedStages.includes(stageKey) || index < currentIndex) {
      return 'complete';
    }

    // Current stage
    if (stageKey === currentStage) {
      return 'current';
    }

    // Next stage after current - unlocked if current stage can proceed
    if (index === currentIndex + 1) {
      return currentStageCanProceed ? 'unlocked' : 'locked';
    }

    // All future stages are locked
    return 'locked';
  };

  const getStageHref = (stage: StageConfig, status: string) => {
    // Don't allow navigation to locked stages
    if (status === 'locked') {
      return '#';
    }

    if (!clientId) return stage.href;
    return `${stage.href}?client=${clientId}`;
  };

  const handleStageClick = (e: React.MouseEvent, status: string) => {
    if (status === 'locked') {
      e.preventDefault();
      alert('Complete the current stage before proceeding to this stage.');
    }
  };

  return (
    <div className="mb-6">
      {/* Desktop/Tablet: Horizontal Stepper */}
      <div className="hidden sm:block">
        <div className="flex items-center justify-between">
          {JOURNEY_STAGES.map((stage, index) => {
            const status = getStageStatus(index, stage.key);
            const completion = stageCompletionPct[stage.key];
            const isClickable = status !== 'locked';

            return (
              <React.Fragment key={stage.key}>
                {/* Stage Circle and Label */}
                <div className="flex flex-col items-center">
                  <Link
                    href={getStageHref(stage, status)}
                    onClick={(e) => handleStageClick(e, status)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all ${
                      status === 'complete'
                        ? 'border-green-500 bg-green-500 text-white hover:bg-green-600'
                        : status === 'current'
                        ? 'border-blue-600 bg-blue-600 text-white shadow-lg'
                        : status === 'unlocked'
                        ? 'border-blue-400 bg-blue-50 text-blue-600 hover:bg-blue-100'
                        : 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed'
                    } ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                    title={status === 'locked' ? 'Complete previous stages first' : ''}
                  >
                    {status === 'complete' ? (
                      <span className="text-lg">✓</span>
                    ) : status === 'current' ? (
                      <span className="h-2 w-2 rounded-full bg-white"></span>
                    ) : status === 'locked' ? (
                      <span className="text-xs">🔒</span>
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </Link>
                  <div className="mt-2 text-center">
                    <div
                      className={`text-xs font-medium ${
                        status === 'current'
                          ? 'text-blue-600'
                          : status === 'complete'
                          ? 'text-gray-700'
                          : status === 'unlocked'
                          ? 'text-blue-500'
                          : 'text-gray-400'
                      }`}
                    >
                      {stage.label}
                    </div>
                    {status === 'current' && completion !== undefined && (
                      <div className="mt-1 text-xs text-gray-500">{completion}% complete</div>
                    )}
                    {status === 'locked' && (
                      <div className="mt-1 text-xs text-gray-400">Locked</div>
                    )}
                  </div>
                </div>

                {/* Connector Line */}
                {index < JOURNEY_STAGES.length - 1 && (
                  <div className="flex-1 px-2">
                    <div
                      className={`h-0.5 ${
                        status === 'complete' ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Mobile: Compact Horizontal Stepper */}
      <div className="sm:hidden">
        <div className="flex items-center gap-1 overflow-x-auto pb-2">
          {JOURNEY_STAGES.map((stage, index) => {
            const status = getStageStatus(index, stage.key);
            const isClickable = status !== 'locked';

            return (
              <React.Fragment key={stage.key}>
                <Link
                  href={getStageHref(stage, status)}
                  onClick={(e) => handleStageClick(e, status)}
                  className={`flex h-8 min-w-[80px] items-center justify-center rounded-full px-3 text-xs font-medium transition-all ${
                    status === 'complete'
                      ? 'bg-green-500 text-white'
                      : status === 'current'
                      ? 'bg-blue-600 text-white shadow-md'
                      : status === 'unlocked'
                      ? 'bg-blue-50 text-blue-600 border border-blue-300'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  } ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                >
                  {status === 'complete' && '✓ '}
                  {status === 'locked' && '🔒 '}
                  {stage.label}
                </Link>
                {index < JOURNEY_STAGES.length - 1 && (
                  <span className="text-gray-400">→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
