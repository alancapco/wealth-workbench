'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { post } from '@/lib/endpoints';

interface Gap {
  type: string;
  severity: string;
  description: string;
  action: string;
  urgency: number;
}

interface NewsItem {
  id: string;
  title: string;
  content: string;
  timestamp: string;
  source: string;
  url?: string;
  relevance_score?: number;
  relevance_reasons?: string[];
}

interface Recommendation {
  type: string;
  title: string;
  reason: string;
  action?: string;
  urgency: number;
  category: string;
}

interface Completeness {
  total_fields: number;
  complete_fields: number;
  completeness_pct: number;
  status: string;
}

interface CopilotAnalysis {
  ok: boolean;
  client_id: string;
  client_name: string;
  stage: string;
  analyzed_at: string;
  current_state: string;
  completeness: Completeness;
  gaps: Gap[];
  gap_count: number;
  urgent_count: number;
  relevant_news: NewsItem[];
  news_count: number;
  news_source: string;
  recommendations: Recommendation[];
  urgency_score: number;
  source: string;
}

interface CopilotContextValue {
  analysis: CopilotAnalysis | null;
  loading: boolean;
  error: string | null;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  refresh: (clientId: string, stage: string) => Promise<void>;
  currentClientId: string | null;
  currentStage: string | null;
  currentPage: string | null;
}

const CopilotContext = createContext<CopilotContextValue | undefined>(undefined);

export function CopilotProvider({ children }: { children: React.ReactNode }) {
  const [analysis, setAnalysis] = useState<CopilotAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [currentClientId, setCurrentClientId] = useState<string | null>(null);
  const [currentStage, setCurrentStage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<string | null>(null);

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const refresh = useCallback(async (clientId: string, stage: string) => {
    if (!clientId) return;

    setLoading(true);
    setError(null);
    setCurrentClientId(clientId);
    setCurrentStage(stage);

    try {
      const result = await post(`/journey/clients/${clientId}/copilot/analyze`, {
        stage,
        question: '', // Not used for analysis
      });

      if (result.data && result.data.ok) {
        setAnalysis(result.data);
      } else {
        setError(result.data?.error || 'Analysis failed');
      }
    } catch (err: any) {
      console.error('Copilot analysis failed:', err);
      setError(err?.message || 'Failed to analyze client');
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-refresh when client or page changes (for client-specific analysis)
  useEffect(() => {
    const clientId = searchParams.get('client');
    if (clientId && pathname.includes('/journey/')) {
      const pathParts = pathname.split('/journey/');
      const pathSegments = pathParts[1]?.split('/').filter(Boolean) || [];
      const stage = pathSegments[0]?.toUpperCase() || 'ENGAGE';
      const page = pathSegments[1] || null; // e.g., 'profile', 'documents', 'holdings'

      // Only refresh if client or stage changed
      if (clientId !== currentClientId || stage !== currentStage) {
        refresh(clientId, stage);
      }

      // Update page tracking even if not refreshing analysis
      if (page !== currentPage) {
        setCurrentPage(page);
      }
    } else {
      // Clear analysis when not on a client-specific page
      if (analysis !== null) {
        setAnalysis(null);
        setCurrentClientId(null);
        setCurrentStage(null);
        setCurrentPage(null);
      }
    }
  }, [pathname, searchParams, refresh, currentClientId, currentStage, currentPage, analysis]);

  const value: CopilotContextValue = {
    analysis,
    loading,
    error,
    isOpen,
    setIsOpen,
    refresh,
    currentClientId,
    currentStage,
    currentPage,
  };

  return (
    <CopilotContext.Provider value={value}>
      {children}
    </CopilotContext.Provider>
  );
}

export function useCopilot() {
  const context = useContext(CopilotContext);
  if (!context) {
    throw new Error('useCopilot must be used within CopilotProvider');
  }
  return context;
}
