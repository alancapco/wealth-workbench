'use client';

import React, { useState } from 'react';
import { useCopilot } from '@/lib/copilot/CopilotContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { post } from '@/lib/endpoints';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function CopilotWidget() {
  const { analysis, loading, error, isOpen, setIsOpen, currentClientId, currentStage } = useCopilot();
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
          <span className="text-sm font-semibold">💡 Wealth Copilot</span>
          {analysis && analysis.urgent_count > 0 && (
            <Badge variant="destructive" className="h-5 text-xs">
              {analysis.urgent_count}
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(false)}
          className="h-7 w-7 p-0"
        >
          ✕
        </Button>
      </div>

      {/* Context indicator */}
      <div className="px-4 py-2 bg-blue-50 border-b border-blue-100 text-xs text-blue-800">
        {hasClientContext ? (
          <span>📍 Context: {analysis?.client_name || 'Client'} • {analysis?.stage || currentStage}</span>
        ) : (
          <span>💬 General Assistant • No client selected</span>
        )}
      </div>

      {/* Client Analysis Summary (when available) */}
      {analysis && hasClientContext && (
        <div className="px-4 py-3 bg-neutral-50 border-b border-neutral-200">
          <div className="text-xs font-medium text-neutral-700 mb-1">Quick Summary</div>
          <div className="text-xs text-neutral-600 space-y-1">
            {analysis.urgent_count > 0 && (
              <div className="text-red-600 font-medium">🚨 {analysis.urgent_count} urgent action(s)</div>
            )}
            {analysis.gap_count > 0 && (
              <div>⚠️ {analysis.gap_count} item(s) need attention</div>
            )}
            {analysis.news_count > 0 && (
              <div>📰 {analysis.news_count} relevant news item(s)</div>
            )}
          </div>
        </div>
      )}

      {/* Messages / Conversation */}
      <ScrollArea className="flex-1 px-4 py-3">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <div className="text-neutral-400 text-sm mb-4">👋 Ask me anything</div>
            <div className="text-xs text-neutral-500 space-y-2">
              <div className="bg-neutral-50 rounded p-2 text-left">
                <strong>Try asking:</strong>
                <ul className="mt-1 space-y-1 text-neutral-600">
                  <li>• What should I focus on today?</li>
                  <li>• What's missing for this client?</li>
                  <li>• Explain the urgent actions</li>
                  <li>• What news affects this portfolio?</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`${
                msg.role === 'user'
                  ? 'bg-blue-50 border-blue-200'
                  : 'bg-neutral-50 border-neutral-200'
              } border rounded-lg p-3`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-neutral-700">
                  {msg.role === 'user' ? '👤 You' : '🤖 Copilot'}
                </span>
                <span className="text-[10px] text-neutral-400">
                  {msg.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <div className="text-sm text-neutral-800 whitespace-pre-wrap">
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        {chatLoading && (
          <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-3 mt-4">
            <div className="flex items-center gap-2">
              <div className="animate-pulse">🤖 Copilot</div>
              <div className="text-xs text-neutral-500">Thinking...</div>
            </div>
          </div>
        )}
      </ScrollArea>

      {/* Input area at bottom */}
      <div className="border-t border-neutral-200 bg-white p-4">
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
                ? "Ask about this client..."
                : "Ask about priorities, clients, or navigate to a client page..."
            }
            className="resize-none text-sm"
            rows={3}
          />
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-neutral-400">
              Press Enter to send, Shift+Enter for new line
            </span>
            <Button
              onClick={handleSubmit}
              disabled={!inputValue.trim() || chatLoading}
              size="sm"
            >
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
