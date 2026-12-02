'use client';

import React, { useState } from 'react';
import { useCopilot } from '@/lib/copilot/CopilotContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { post } from '@/lib/endpoints';
import {
  Lightbulb,
  Target,
  MessageSquare,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertTriangle,
  X,
  Send,
  BarChart3,
  DollarSign
} from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function CopilotWidget() {
  const { analysis, loading, error, isOpen, setIsOpen, currentClientId, currentStage, currentPage } = useCopilot();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Always show the widget
  const hasClientContext = Boolean(currentClientId);

  const handleSubmit = async () => {
    if (!inputValue.trim() || chatLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setChatLoading(true);

    try {
      let response;
      if (currentClientId && currentStage) {
        // Use existing copilot endpoint with client context
        const result = await post(`/journey/clients/${currentClientId}/copilot`, {
          question: userMessage.content,
          stage: currentStage,
          page: currentPage, // Include current page context
        });
        response = result.data?.text || 'No response from copilot.';
      } else {
        // Use general assistant endpoint (still uses LLM from .env)
        const result = await post('/journey/copilot/general', {
          question: userMessage.content,
          stage: 'GENERAL', // Not used but required by schema
        });
        response = result.data?.text || 'No response from copilot.';
      }

      const assistantMessage: Message = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      const errorMessage: Message = {
        role: 'assistant',
        content: `Error: ${err?.message || 'Failed to get response'}`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setChatLoading(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  // Right sidebar panel - VS Code style
  return (
    <div className="fixed top-0 right-0 h-screen w-[400px] bg-white border-l border-neutral-200 flex flex-col z-40">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 bg-neutral-50">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-semibold">Copilot Assistant</span>
          {analysis && analysis.urgent_count > 0 && (
            <Badge variant="destructive" className="h-5 text-xs">
              {analysis.urgent_count}
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          onClick={() => setIsOpen(false)}
          className="h-7 w-7 p-0"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Context indicator */}
      <div className="px-4 py-2 bg-blue-50 border-b border-blue-100 text-xs text-blue-800">
        {hasClientContext ? (
          <span>
            Context: {analysis?.client_name || 'Client'} &gt; {analysis?.stage || currentStage}
            {currentPage && ` > ${currentPage}`}
          </span>
        ) : (
          <span>General Assistant • No client selected</span>
        )}
      </div>

      <ScrollArea className="flex-1">
        {/* Insights Section */}
        {analysis && hasClientContext && (
          <>
            <div className="px-4 py-3">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <h3 className="text-xs font-semibold text-neutral-700 uppercase">Insights</h3>
              </div>

              <div className="space-y-3">
                {/* Show gaps as insights */}
                {analysis.gaps.slice(0, 3).map((gap, idx) => (
                  <div key={idx} className="text-xs">
                    <div className="flex items-start gap-2">
                      {gap.severity === 'HIGH' ? (
                        <AlertTriangle className="w-3 h-3 text-red-500 mt-0.5 flex-shrink-0" />
                      ) : (
                        <TrendingUp className="w-3 h-3 text-amber-500 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-neutral-700">{gap.description}</p>
                        {gap.action && (
                          <Button
                            variant="link"
                            className="h-auto p-0 text-xs text-blue-600 hover:text-blue-800"
                          >
                            Show Details
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Show recommendations as insights */}
                {analysis.recommendations.slice(0, 2).map((rec, idx) => (
                  <div key={`rec-${idx}`} className="text-xs">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-neutral-700">{rec.title}</p>
                        {rec.action && (
                          <Button
                            variant="link"
                            className="h-auto p-0 text-xs text-blue-600 hover:text-blue-800"
                          >
                            {rec.action}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Suggested Actions Section */}
            <div className="px-4 py-3">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 text-blue-600" />
                <h3 className="text-xs font-semibold text-neutral-700 uppercase">Suggested Actions</h3>
              </div>

              <div className="space-y-2">
                {analysis.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <span className="font-semibold text-neutral-500 flex-shrink-0">{idx + 1}.</span>
                    <div className="flex-1">
                      <p className="text-neutral-700 font-medium">{rec.title}</p>
                      <p className="text-neutral-500 text-[11px] mt-0.5">{rec.reason}</p>
                      {rec.action && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-[11px] mt-1 px-2"
                        >
                          {rec.action}
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />
          </>
        )}

        {/* Ask Copilot Chat Section */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-purple-600" />
            <h3 className="text-xs font-semibold text-neutral-700 uppercase">Ask Copilot</h3>
          </div>

          {/* Example questions if no messages */}
          {messages.length === 0 && (
            <div className="space-y-2 mb-3">
              <button
                onClick={() => setInputValue("What if I increase fixed income by...")}
                className="w-full text-left text-xs bg-neutral-50 hover:bg-neutral-100 rounded p-2 text-neutral-600 border border-neutral-200"
              >
                What if I increase fixed income by...
              </button>
              <button
                onClick={() => setInputValue("How does this compare to peers?")}
                className="w-full text-left text-xs bg-neutral-50 hover:bg-neutral-100 rounded p-2 text-neutral-600 border border-neutral-200"
              >
                How does this compare to peers?
              </button>
              <button
                onClick={() => setInputValue("What's the tax impact of...")}
                className="w-full text-left text-xs bg-neutral-50 hover:bg-neutral-100 rounded p-2 text-neutral-600 border border-neutral-200"
              >
                What&apos;s the tax impact of...
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-3 mb-3">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`${
                  msg.role === 'user'
                    ? 'bg-blue-50 border-blue-200'
                    : 'bg-neutral-50 border-neutral-200'
                } border rounded-lg p-2`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-neutral-700">
                    {msg.role === 'user' ? 'You' : 'Copilot'}
                  </span>
                  <span className="text-[10px] text-neutral-400">
                    {msg.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <div className="text-xs text-neutral-800 whitespace-pre-wrap">
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {chatLoading && (
            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="animate-pulse text-xs">Thinking...</div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Stats Section (at bottom of scroll area) */}
        {analysis && hasClientContext && (
          <>
            <Separator />
            <div className="px-4 py-3">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-4 h-4 text-teal-600" />
                <h3 className="text-xs font-semibold text-neutral-700 uppercase">Quick Stats</h3>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-600">Completeness</span>
                  <span className="font-semibold text-neutral-800">
                    {analysis.completeness?.completeness_pct || 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-600">Stage</span>
                  <Badge variant="outline" className="text-[10px] h-5">
                    {analysis.stage}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-600">Gaps</span>
                  <span className="font-semibold text-neutral-800">
                    {analysis.gap_count}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </ScrollArea>

      {/* Input area at bottom */}
      <div className="border-t border-neutral-200 bg-white p-3">
        <div className="space-y-2">
          <Textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder={
              hasClientContext
                ? "Type your question..."
                : "Ask about priorities, clients..."
            }
            className="resize-none text-xs"
            rows={2}
          />
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-neutral-400">
              Enter to send
            </span>
            <Button
              onClick={handleSubmit}
              disabled={!inputValue.trim() || chatLoading}
              size="sm"
              className="h-7 text-xs px-3"
            >
              <Send className="w-3 h-3 mr-1" />
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
