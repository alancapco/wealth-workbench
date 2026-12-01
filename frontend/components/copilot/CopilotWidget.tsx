'use client';

import React, { useState } from 'react';
import { useCopilot } from '@/lib/copilot/CopilotContext';
import { Card } from '@/components/ui/WorkbenchUI';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { post } from '@/lib/endpoints';

export function CopilotWidget() {
  const { analysis, loading, error, isOpen, setIsOpen, currentClientId, currentStage } = useCopilot();
  const [chatMode, setChatMode] = useState(false);
  const [chatQuestion, setChatQuestion] = useState('');
  const [chatAnswer, setChatAnswer] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Always show the widget
  const hasClientContext = Boolean(currentClientId);

  // Minimized badge state
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-black px-4 py-3 text-white shadow-lg hover:bg-neutral-800 transition-colors"
        aria-label="Open Copilot"
      >
        <span className="text-sm font-medium">💡 Copilot</span>
        {analysis && analysis.urgent_count > 0 && (
          <Badge variant="destructive" className="h-5 min-w-5 text-xs">
            {analysis.urgent_count}
          </Badge>
        )}
        {loading && (
          <span className="text-xs text-neutral-400">Analyzing...</span>
        )}
      </button>
    );
  }

  const handleChatSubmit = async () => {
    if (!chatQuestion.trim()) return;

    setChatLoading(true);
    setChatAnswer('');

    try {
      // If we have client context, use the analyze endpoint
      if (currentClientId && currentStage) {
        const result = await post(`/journey/clients/${currentClientId}/copilot`, {
          question: chatQuestion,
          stage: currentStage,
        });
        setChatAnswer(result.data?.text || 'No response');
      } else {
        // General assistant without client context
        setChatAnswer('I can help you with wealth management tasks. For detailed client analysis, please navigate to a client page or journey stage.');
      }
    } catch (err: any) {
      setChatAnswer(`Error: ${err?.message || 'Failed to get response'}`);
    } finally {
      setChatLoading(false);
    }
  };

  // Expanded panel state
  return (
    <div className="fixed bottom-6 right-6 z-50 w-[420px] max-h-[650px] rounded-lg border border-neutral-200 bg-white shadow-2xl flex flex-col">
      {/* Header */}
      <div className="sticky top-0 flex items-center justify-between border-b bg-white p-4 rounded-t-lg">
        <div className="flex-1">
          <h3 className="font-semibold text-base">Wealth Copilot</h3>
          {analysis && (
            <p className="text-xs text-neutral-500 mt-0.5">
              {analysis.client_name} · {analysis.stage}
            </p>
          )}
          {!hasClientContext && (
            <p className="text-xs text-neutral-500 mt-0.5">
              General Assistant
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasClientContext && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setChatMode(!chatMode)}
              className="text-xs"
            >
              {chatMode ? 'Analysis' : 'Chat'}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(false)}
            className="h-8 w-8 p-0"
            aria-label="Close"
          >
            ✕
          </Button>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 p-4">
        {loading && (
          <div className="flex items-center justify-center py-8 text-sm text-neutral-500">
            <div className="animate-pulse">Analyzing client state...</div>
          </div>
        )}

        {error && (
          <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-800">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Chat Mode */}
        {(chatMode || !hasClientContext) && (
          <div className="space-y-4">
            <div className="rounded-md bg-blue-50 border border-blue-200 p-3 text-sm">
              <div className="font-medium text-blue-900 mb-1">Ask me anything</div>
              <div className="text-blue-800 text-xs">
                {hasClientContext
                  ? 'Ask questions about this client, their portfolio, or what actions to take.'
                  : 'Ask me about wealth management, priorities, or navigate to a client page for specific analysis.'}
              </div>
            </div>

            <div className="space-y-2">
              <Textarea
                rows={3}
                value={chatQuestion}
                onChange={(e) => setChatQuestion(e.target.value)}
                placeholder={hasClientContext ? "What should I focus on with this client?" : "What should I prioritize today?"}
                className="text-sm"
              />
              <Button
                onClick={handleChatSubmit}
                disabled={!chatQuestion.trim() || chatLoading}
                className="w-full"
              >
                {chatLoading ? 'Thinking...' : 'Ask'}
              </Button>
            </div>

            {chatAnswer && (
              <div className="rounded-md bg-neutral-50 border border-neutral-200 p-3 text-sm">
                <div className="font-medium text-neutral-900 mb-1">Response:</div>
                <div className="text-neutral-700 whitespace-pre-wrap">{chatAnswer}</div>
              </div>
            )}
          </div>
        )}

        {/* Analysis Mode */}
        {!chatMode && hasClientContext && analysis && (
          <div className="space-y-4">
            {/* Current State Summary */}
            <div className="rounded-md bg-blue-50 border border-blue-200 p-3 text-sm">
              <div className="font-medium text-blue-900 mb-1">Current State</div>
              <div className="text-blue-800 text-xs leading-relaxed">{analysis.current_state}</div>
            </div>

            {/* Urgent Actions */}
            {analysis.urgent_count > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="destructive" className="text-xs">
                    🚨 {analysis.urgent_count} Urgent
                  </Badge>
                </div>
                <div className="space-y-2">
                  {analysis.recommendations
                    .filter((r) => r.urgency >= 80)
                    .slice(0, 3)
                    .map((rec, i) => (
                      <div
                        key={i}
                        className="rounded-md border-l-4 border-red-500 bg-red-50 p-2.5 text-sm"
                      >
                        <div className="font-medium text-red-900">{rec.title}</div>
                        <div className="text-xs text-red-700 mt-0.5">{rec.reason}</div>
                        {rec.action && (
                          <div className="text-xs text-red-600 mt-1 italic">
                            Action: {rec.action.replace(/_/g, ' ')}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Profile Completeness */}
            {analysis.completeness && (
              <div>
                <h4 className="font-medium text-sm mb-2">📋 Profile Status</h4>
                <div className="rounded-md bg-neutral-50 border p-2.5 text-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-neutral-600">Completeness</span>
                    <span className="text-xs font-semibold">
                      {analysis.completeness.completeness_pct}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        analysis.completeness.completeness_pct >= 90
                          ? 'bg-green-500'
                          : analysis.completeness.completeness_pct >= 50
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${analysis.completeness.completeness_pct}%` }}
                    />
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">
                    {analysis.completeness.complete_fields} of {analysis.completeness.total_fields} fields complete
                  </div>
                </div>
              </div>
            )}

            {/* Gaps & Missing Items */}
            {analysis.gaps && analysis.gaps.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">⚠️ What's Missing</h4>
                <div className="space-y-1.5">
                  {analysis.gaps.slice(0, 5).map((gap, i) => (
                    <div key={i} className="text-sm flex items-start gap-2">
                      <span className="text-base">
                        {gap.severity === 'HIGH' ? '❌' : gap.severity === 'MEDIUM' ? '⚠️' : '•'}
                      </span>
                      <span className="flex-1 text-neutral-700">{gap.description}</span>
                    </div>
                  ))}
                  {analysis.gap_count > 5 && (
                    <div className="text-xs text-neutral-500 pl-6">
                      + {analysis.gap_count - 5} more items
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Relevant News */}
            {analysis.relevant_news && analysis.relevant_news.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">
                  📰 Relevant News
                  <span className="text-xs text-neutral-500 ml-2">({analysis.news_source})</span>
                </h4>
                <div className="space-y-2">
                  {analysis.relevant_news.slice(0, 3).map((news, i) => (
                    <div key={i} className="rounded-md border border-neutral-200 bg-neutral-50 p-2.5 text-sm">
                      <div className="font-medium text-neutral-900 text-xs mb-1 leading-snug">
                        {news.title}
                      </div>
                      {news.content && (
                        <div className="text-xs text-neutral-600 line-clamp-2 mb-1">
                          {news.content}
                        </div>
                      )}
                      {news.relevance_reasons && news.relevance_reasons.length > 0 && (
                        <div className="text-xs text-blue-600 mt-1">
                          → {news.relevance_reasons.join(', ')}
                        </div>
                      )}
                      {news.url && (
                        <a
                          href={news.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline mt-1 inline-block"
                        >
                          Read more →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Next Actions / Recommendations */}
            {analysis.recommendations && analysis.recommendations.length > 0 && (
              <div>
                <h4 className="font-medium text-sm mb-2">💡 Recommended Actions</h4>
                <div className="space-y-1.5">
                  {analysis.recommendations
                    .filter((r) => r.urgency < 80) // Non-urgent ones
                    .slice(0, 4)
                    .map((rec, i) => (
                      <div key={i} className="text-sm flex items-start gap-2">
                        <span className="text-neutral-500 font-medium text-xs mt-0.5">
                          {i + 1}.
                        </span>
                        <div className="flex-1">
                          <div className="text-neutral-800">{rec.title}</div>
                          {rec.reason && (
                            <div className="text-xs text-neutral-500 mt-0.5">{rec.reason}</div>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Footer - Last Updated */}
            {analysis.analyzed_at && (
              <div className="text-xs text-neutral-400 text-center pt-2 border-t">
                Updated: {new Date(analysis.analyzed_at).toLocaleTimeString()}
              </div>
            )}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
