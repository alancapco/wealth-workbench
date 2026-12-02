'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download
} from 'lucide-react';

interface ClientDocumentsTabProps {
  clientId: string;
}

const SAMPLE_DOCUMENTS = [
  {
    id: '1',
    name: 'RPQ Assessment',
    status: 'expired',
    lastUpdated: 'Nov 20, 2024',
    validUntil: 'Nov 30, 2024',
    impact: 'Blocks new investment orders'
  },
  {
    id: '2',
    name: 'Tax Certificate',
    status: 'expiring-soon',
    lastUpdated: 'Jan 15, 2024',
    validUntil: 'Jan 31, 2025',
    impact: null
  },
  {
    id: '3',
    name: 'KYC Package',
    status: 'current',
    lastUpdated: 'Dec 20, 2023',
    validUntil: 'Dec 20, 2025',
    impact: null
  },
];

export function ClientDocumentsTab({ clientId }: ClientDocumentsTabProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'expired':
        return {
          icon: <AlertTriangle className="w-4 h-4" />,
          color: 'text-red-600',
          bg: 'bg-red-50',
          border: 'border-red-200',
          badge: 'destructive' as const,
        };
      case 'expiring-soon':
        return {
          icon: <Clock className="w-4 h-4" />,
          color: 'text-amber-600',
          bg: 'bg-amber-50',
          border: 'border-amber-200',
          badge: 'default' as const,
        };
      case 'current':
        return {
          icon: <CheckCircle2 className="w-4 h-4" />,
          color: 'text-green-600',
          bg: 'bg-green-50',
          border: 'border-green-200',
          badge: 'outline' as const,
        };
      default:
        return {
          icon: <FileText className="w-4 h-4" />,
          color: 'text-gray-600',
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          badge: 'outline' as const,
        };
    }
  };

  return (
    <div className="space-y-4">
      {/* Compliance Status Dashboard */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Compliance Status</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-amber-50 rounded-lg">
            <div className="text-2xl font-bold text-amber-600">89%</div>
            <div className="text-xs text-gray-600 mt-1">Overall Status</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">8</div>
            <div className="text-xs text-gray-600 mt-1">Current Documents</div>
          </div>
          <div className="text-center p-3 bg-amber-50 rounded-lg">
            <div className="text-2xl font-bold text-amber-600">1</div>
            <div className="text-xs text-gray-600 mt-1">Expiring Soon</div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">1</div>
            <div className="text-xs text-gray-600 mt-1">Overdue</div>
          </div>
        </div>
      </Card>

      {/* Documents List */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Required Documents</h3>
          <Button variant="outline" className="text-xs">
            Upload Document
          </Button>
        </div>

        <div className="space-y-3">
          {SAMPLE_DOCUMENTS.map((doc) => {
            const config = getStatusConfig(doc.status);
            return (
              <div key={doc.id} className={`p-4 rounded-lg border ${config.bg} ${config.border}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={config.color}>
                      {config.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-semibold text-gray-900">{doc.name}</h4>
                        <Badge variant={config.badge} className="text-xs uppercase">
                          {doc.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div>Last Updated: {doc.lastUpdated}</div>
                        <div>Valid Until: {doc.validUntil}</div>
                        {doc.impact && (
                          <div className="text-red-700 font-medium mt-2">
                            Impact: {doc.impact}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="text-xs px-2 py-1">
                      <Download className="w-3 h-3 mr-1" />
                      View
                    </Button>
                    {doc.status !== 'current' && (
                      <Button variant="default" className="text-xs px-2 py-1">
                        {doc.status === 'expired' ? 'Renew Now' : 'Update'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Compliance Audit Trail */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Audit Trail</h3>
        <div className="space-y-2 text-sm">
          {[
            { date: 'Dec 2', event: 'Document review completed', actor: 'Compliance RM' },
            { date: 'Nov 30', event: 'RPQ expired', actor: 'System Alert' },
            { date: 'Nov 20', event: 'Tax cert renewal reminder sent', actor: 'System' },
          ].map((entry, idx) => (
            <div key={idx} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
              <div>
                <span className="font-medium">{entry.event}</span>
                <span className="text-gray-500 text-xs ml-2">by {entry.actor}</span>
              </div>
              <span className="text-gray-500 text-xs">{entry.date}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
