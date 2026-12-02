'use client';

import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GaugeChart, ProgressBar } from '@/components/charts';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Target
} from 'lucide-react';

interface ClientOverviewProps {
  client: any;
  riskScore?: number;
  goals?: Array<{
    id: string;
    name: string;
    target: number;
    current: number;
    progress: number;
    status: 'on-track' | 'needs-boost' | 'ahead';
  }>;
  alerts?: Array<{
    id: string;
    severity: 'high' | 'medium' | 'low';
    title: string;
    description: string;
    action?: string;
  }>;
  recentActivity?: Array<{
    id: string;
    timestamp: string;
    title: string;
    description: string;
  }>;
  familyGraphComponent?: ReactNode;
}

export function ClientOverviewTab({
  client,
  riskScore = 32,
  goals = [],
  alerts = [],
  recentActivity = [],
  familyGraphComponent
}: ClientOverviewProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* Left Column - Profile & Risk */}
      <div className="space-y-4">
        <Card className="p-4">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-lg font-bold text-blue-600">
                {client?.name?.charAt(0) || 'C'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900">{client?.name}</h2>
              <div className="flex flex-wrap gap-2 mt-1">
                <Badge variant="outline" className="text-xs">{client?.region}</Badge>
                <Badge variant="outline" className="text-xs">{client?.risk_profile}</Badge>
                {client?.is_family_office && (
                  <Badge className="text-xs bg-purple-100 text-purple-800">Family Office</Badge>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">AUM</span>
              <span className="font-semibold">${(client?.aum || 0).toLocaleString()}M</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Client Type</span>
              <span className="font-semibold">{client?.client_type || 'Individual'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Currency</span>
              <span className="font-semibold">{client?.currency || 'USD'}</span>
            </div>
          </div>
        </Card>

        {/* Risk Dashboard */}
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Risk Dashboard</h3>
          <div className="flex justify-center mb-3">
            <GaugeChart value={riskScore} size={120} color="#10b981" />
          </div>
          <p className="text-xs text-center text-gray-600 mb-3">
            Overall Risk Score: <span className="font-semibold">{riskScore}/100</span>
          </p>
          <div className="space-y-2 text-xs">
            <ProgressBar value={42} label="Concentration" color="blue" />
            <ProgressBar value={28} label="Geographic" color="green" />
            <ProgressBar value={35} label="Currency" color="amber" />
          </div>
        </Card>

        {/* Family Graph */}
        {familyGraphComponent && (
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Family Relationships</h3>
            {familyGraphComponent}
          </Card>
        )}
      </div>

      {/* Center Column - Goals & Performance */}
      <div className="space-y-4">
        {/* Financial Goals */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900">Financial Goals</h3>
            <Target className="w-4 h-4 text-blue-600" />
          </div>

          {goals.length === 0 ? (
            <p className="text-sm text-gray-500">No goals configured</p>
          ) : (
            <div className="space-y-4">
              {goals.map(goal => (
                <div key={goal.id} className="border-b border-gray-100 pb-3 last:border-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{goal.name}</span>
                    {goal.status === 'on-track' && (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    )}
                    {goal.status === 'needs-boost' && (
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                    )}
                    {goal.status === 'ahead' && (
                      <TrendingUp className="w-4 h-4 text-blue-500" />
                    )}
                  </div>
                  <ProgressBar
                    value={goal.progress}
                    color={goal.status === 'ahead' ? 'blue' : goal.status === 'on-track' ? 'green' : 'amber'}
                  />
                  <div className="flex justify-between mt-1 text-xs text-gray-600">
                    <span>${(goal.current || 0).toFixed(1)}M of ${goal.target}M</span>
                    <span>{goal.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Activity */}
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Activity</h3>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-gray-500">No recent activity</p>
          ) : (
            <div className="space-y-3">
              {recentActivity.map(activity => (
                <div key={activity.id} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.description}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Right Column - Alerts & Quick Actions */}
      <div className="space-y-4">
        {/* Alerts */}
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Alerts & Opportunities</h3>
          {alerts.length === 0 ? (
            <div className="text-center py-4">
              <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">All clear!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map(alert => (
                <div
                  key={alert.id}
                  className={`
                    p-3 rounded-lg border
                    ${alert.severity === 'high' ? 'bg-red-50 border-red-200' : ''}
                    ${alert.severity === 'medium' ? 'bg-amber-50 border-amber-200' : ''}
                    ${alert.severity === 'low' ? 'bg-blue-50 border-blue-200' : ''}
                  `}
                >
                  <div className="flex items-start gap-2">
                    {alert.severity === 'high' && (
                      <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{alert.title}</p>
                      <p className="text-xs text-gray-700 mt-1">{alert.description}</p>
                      {alert.action && (
                        <button className="text-xs text-blue-600 hover:text-blue-800 mt-1 font-medium">
                          {alert.action}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
