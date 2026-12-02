'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { call, get, post } from '@/lib/endpoints';
import { PageShell, Card, Button, SectionLabel, Loading, ErrorState } from '@/components/ui/WorkbenchUI';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { DatePicker } from '@/components/ui/date-picker';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import CanonicalBriefView from '@/components/CanonicalBriefView';
import { PolicyCheckPanel } from '@/components/PolicyCheckPanel';
import FamilyGraphPanel from '@/components/FamilyGraphPanel';
import { JourneyProgressStepper } from '@/components/journey/JourneyProgressStepper';
import { StageCompletionCard } from '@/components/journey/StageCompletionCard';
import { JourneyBreadcrumbs } from '@/components/journey/JourneyBreadcrumbs';

function isoDate(value?: Date) {
  if (!value) return undefined;
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${value.getFullYear()}-${month}-${day}`;
}

type Stage = 'engage' | 'discover' | 'recommend' | 'act' | 'approvals' | 'service';

const LINKS: { href: string; label: string; stage: Stage }[] = [
  { href: '/journey', label: 'Engage', stage: 'engage' },
  { href: '/journey/discover', label: 'Discover', stage: 'discover' },
  { href: '/journey/recommend', label: 'Recommend', stage: 'recommend' },
  { href: '/journey/act', label: 'Act', stage: 'act' },
  { href: '/journey/approvals', label: 'Approvals', stage: 'approvals' },
  { href: '/journey/service', label: 'Service', stage: 'service' },
];

const STAGE_SEQUENCE: Record<Stage, Stage | null> = {
  engage: 'discover',
  discover: 'recommend',
  recommend: 'act',
  act: 'approvals',
  approvals: 'service',
  service: null, // Final stage
};

function JourneyWorkspaceInner({ stage }: { stage: Stage }) {
  const params = useSearchParams();
  const router = useRouter();
  const requested = params.get('client') || '';
  const [clientId, setClientId] = useState<string>(requested);
  const [error, setError] = useState<string>('');
  const [busy, setBusy] = useState(false);
  const [payload, setPayload] = useState<any>(null);
  const [extra, setExtra] = useState<any>(null);
  const [message, setMessage] = useState('');
  const [query, setQuery] = useState('');
  const [matches, setMatches] = useState<any[]>([]);

  const run = async (work: () => Promise<void>) => {
    setBusy(true);
    setError('');
    try {
      await work();
    } catch (err: any) {
      setError(err?.message || 'Request failed');
    } finally {
      setBusy(false);
    }
  };

  const handleStageComplete = async () => {
    const nextStage = STAGE_SEQUENCE[stage];
    if (!nextStage) {
      setMessage('You are already at the final stage.');
      return;
    }

    try {
      // Record stage completion event
      if (clientId) {
        await post('/journey/events', {
          stage: stage.toUpperCase(),
          event: 'stage_completed',
          client_id: clientId,
        });
      }

      // Navigate to next stage
      const nextLink = LINKS.find(link => link.stage === nextStage);
      if (nextLink) {
        const nextUrl = clientId ? `${nextLink.href}?client=${clientId}` : nextLink.href;
        router.push(nextUrl);
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to advance stage');
    }
  };

  // Helper to select a client and update URL
  const selectClient = (id: string) => {
    setClientId(id);
    const currentPath = LINKS.find(link => link.stage === stage)?.href || '/journey';
    router.push(`${currentPath}?client=${id}`);
  };

  useEffect(() => {
    if (requested) setClientId(requested);
  }, [requested]);

  useEffect(() => {
    if (stage === 'engage') {
      run(async () => setPayload((await get('/journey/my-day')).data));
    } else if (stage === 'approvals') {
      run(async () => setPayload((await get('/journey/approvals')).data));
    } else if (stage === 'service') {
      run(async () => {
        const notes = await get('/journey/notifications');
        const leads = await get('/journey/leads');
        setPayload({ notes: notes.data, leads: leads.data });
        if (!clientId && leads.data?.[0]) selectClient(leads.data[0].client_id);
      });
    } else if (!clientId) {
      run(async () => {
        const leads = await get('/journey/leads');
        setExtra(leads.data);
        if (leads.data?.[0]) selectClient(leads.data[0].client_id);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  useEffect(() => {
    if (!clientId) return;
    if (stage === 'discover' || stage === 'service') {
      run(async () => {
        const view = (await get(`/journey/clients/${clientId}`)).data;
        if (stage === 'service') {
          setPayload((current: any) => ({ ...(current || {}), ...view }));
        } else {
          setPayload(view);
        }
      });
    }
    if (stage === 'recommend') {
      run(async () => setPayload((await get(`/journey/clients/${clientId}/shortlist`)).data));
    }
    if (stage === 'engage') {
      run(async () => setExtra((await get(`/journey/clients/${clientId}/brief`)).data));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientId, stage]);

  return (
    <PageShell wide>
      {/* Breadcrumbs */}
      <JourneyBreadcrumbs
        clientName={payload?.name}
        clientId={clientId}
        stage={stage.charAt(0).toUpperCase() + stage.slice(1)}
      />

      {/* Journey Progress Stepper */}
      <JourneyProgressStepper currentStage={stage} clientId={clientId} />

      <div className="mb-4 flex flex-wrap gap-2">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-full px-3 py-1 text-sm ${link.stage === stage ? 'bg-black text-white' : 'bg-neutral-100'}`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-neutral-500">
          Synthetic demonstration book. Figures come from the calculation engine. The model writes the words. Orders stay in the sandbox.
        </p>
      </div>
      {error && <ErrorState error={error} />}
      {busy && <Loading />}

      {stage === 'engage' && payload && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Focus today">
            <SectionLabel>Prioritised leads</SectionLabel>
            <ul className="space-y-2">
              {(payload.focus || []).map((lead: any) => (
                <li key={lead.client_id} className="rounded border p-2">
                  <button className="font-medium" onClick={() => selectClient(lead.client_id)} type="button">
                    {lead.rank}. {lead.name}
                  </button>
                  <div className="text-sm text-neutral-600">Score {lead.score}. {lead.next_best_action}</div>
                  <div className="mt-1 flex gap-2">
                    {['PIN', 'SNOOZE', 'DISMISS'].map((state) => (
                      <Button
                        key={state}
                        variant="secondary"
                        onClick={() => run(async () => {
                          await post(`/journey/leads/${lead.client_id}/control`, { state });
                          setPayload((await get('/journey/my-day')).data);
                        })}
                      >
                        {state}
                      </Button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm">RPQ inside the window: {(payload.rpq_expiring || []).length}. Open pipeline: {payload.pipeline_open}. Weighted forecast USD {payload.weighted_forecast_usd}.</p>
            <div className="mt-3 flex gap-2 items-end">
              <div className="flex-1 space-y-1.5">
                <Label>Search the book</Label>
                <Input placeholder="Name or risk profile" value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
              <Button onClick={() => run(async () => {
                const found = await get('/journey/clients', { q: query });
                setMatches(found.data || []);
              })}>Search</Button>
            </div>
            {matches.map((lead: any) => (
              <button key={lead.client_id} className="mt-1 block text-sm" type="button" onClick={() => selectClient(lead.client_id)}>
                {lead.name} · {lead.jurisdiction} · {lead.risk_profile}
              </button>
            ))}
          </Card>
          <Card title="Meeting preparation">
            {extra?.ai?.source && (
              <p className="mb-2 text-xs text-neutral-500">
                {extra.ai.source === 'llm' ? `AI synthesised${extra.ai.model ? ` · ${extra.ai.model}` : ''}` : 'Deterministic brief'} · {extra.ai.grounded_in}
              </p>
            )}
            {extra?.sections ? <CanonicalBriefView brief={extra} /> : <p>Select a lead to prepare the brief.</p>}
            {clientId && (
              <Link
                href={`/meetings?client=${clientId}&returnTo=${encodeURIComponent('/journey/discover?client=' + clientId)}`}
                className="mt-3 inline-block text-sm underline"
              >
                Open meeting studio
              </Link>
            )}
          </Card>
        </div>
      )}

      {stage === 'discover' && (
        <div className="space-y-4">
          {/* Stage Completion Card */}
          {clientId && <StageCompletionCard clientId={clientId} stage="DISCOVER" onProceed={handleStageComplete} />}

          {!clientId && (
            <Card title="Select a client to discover">
              <p className="text-sm text-gray-600 mb-3">Choose a client to view their profile, goals, and documents.</p>
              {extra && extra.length > 0 && (
                <div className="space-y-2">
                  {extra.slice(0, 5).map((lead: any) => (
                    <button
                      key={lead.client_id}
                      onClick={() => selectClient(lead.client_id)}
                      className="w-full text-left px-3 py-2 border rounded hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium text-sm">{lead.name}</div>
                      <div className="text-xs text-gray-500">{lead.jurisdiction} · {lead.risk_profile}</div>
                    </button>
                  ))}
                </div>
              )}
            </Card>
          )}

          {clientId && (
            <Discover stagePayload={payload} clientId={clientId} leads={extra} setClientId={selectClient} run={run} reload={async () => setPayload((await get(`/journey/clients/${clientId}`)).data)} />
          )}
        </div>
      )}

      {stage === 'recommend' && (
        <div className="space-y-4">
          {/* Stage Completion Card */}
          {clientId && <StageCompletionCard clientId={clientId} stage="RECOMMEND" onProceed={handleStageComplete} />}

          {!clientId && (
            <Card title="Select a client">
              <p className="text-sm text-gray-600 mb-3">Choose a client to view recommendations and products.</p>
              {extra && extra.length > 0 && (
                <div className="space-y-2">
                  {extra.slice(0, 5).map((lead: any) => (
                    <button
                      key={lead.client_id}
                      onClick={() => selectClient(lead.client_id)}
                      className="w-full text-left px-3 py-2 border rounded hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium text-sm">{lead.name}</div>
                      <div className="text-xs text-gray-500">{lead.jurisdiction} · {lead.risk_profile}</div>
                    </button>
                  ))}
                </div>
              )}
            </Card>
          )}

          {clientId && !payload && (
            <Card title="Loading recommendations...">
              <Loading />
            </Card>
          )}

          {clientId && payload && (
            <Recommend clientId={clientId} payload={payload} setMessage={setMessage} message={message} run={run} setPayload={setPayload} />
          )}
        </div>
      )}

      {stage === 'act' && (
        <div className="space-y-4">
          {/* Stage Completion Card */}
          {clientId && <StageCompletionCard clientId={clientId} stage="ACT" onProceed={handleStageComplete} />}

          {!clientId && (
            <Card title="Select a client to act">
              <p className="text-sm text-gray-600 mb-3">Choose a client to review and execute their investment cart.</p>
              {extra && extra.length > 0 && (
                <div className="space-y-2">
                  {extra.slice(0, 5).map((lead: any) => (
                    <button
                      key={lead.client_id}
                      onClick={() => selectClient(lead.client_id)}
                      className="w-full text-left px-3 py-2 border rounded hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium text-sm">{lead.name}</div>
                      <div className="text-xs text-gray-500">{lead.jurisdiction} · {lead.risk_profile}</div>
                    </button>
                  ))}
                </div>
              )}
            </Card>
          )}

          {clientId && (
            <Act clientId={clientId} setClientId={selectClient} leads={extra} run={run} />
          )}
        </div>
      )}

      {stage === 'approvals' && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">ℹ</div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">Approval Workflow</h3>
                <p className="text-sm text-blue-700">
                  The person who submits a cart cannot approve it. Orders requiring dual control, vulnerable clients,
                  or non-GREEN suitability results wait here for approval.
                </p>
              </div>
            </div>
          </div>

          {(payload || []).length === 0 && (
            <Card title="Approvals Queue">
              <div className="text-center py-8">
                <div className="text-gray-400 mb-2">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600 font-medium">No pending approval requests</p>
                <p className="text-sm text-gray-500 mt-1">New submissions will appear here</p>
              </div>
            </Card>
          )}

          {(payload || []).filter((row: any) => row.status === 'PENDING').length > 0 && (
            <Card title={`Pending Approvals (${(payload || []).filter((row: any) => row.status === 'PENDING').length})`}>
              <div className="space-y-3">
                {(payload || []).filter((row: any) => row.status === 'PENDING').map((row: any) => (
                  <div key={row.id} className="border border-amber-200 rounded-lg p-4 bg-amber-50">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{row.client_name}</h4>
                          <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-300">
                            {row.status}
                          </Badge>
                          <Badge variant="outline">{row.queue}</Badge>
                        </div>
                        <div className="text-sm text-gray-700 mb-2">
                          <span className="font-medium">Reason:</span> {row.reason}
                        </div>
                        {row.cart_items && row.cart_items.length > 0 && (
                          <div className="text-xs text-gray-600 mt-2 p-2 bg-white rounded border">
                            <div className="font-medium mb-1">Order Details:</div>
                            {row.cart_items.map((item: any, idx: number) => (
                              <div key={idx} className="flex justify-between py-0.5">
                                <span>{item.side} {item.product_id}</span>
                                <span className="font-mono">USD {item.amount_usd?.toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2 border-t">
                      <Button
                        onClick={() => run(async () => {
                          await post(`/journey/approvals/${row.id}/decide`, {
                            decision: 'APPROVE',
                            role: 'SALES_MANAGER',
                            actor: 'fixture:sales-manager@example.test',
                            reason: 'Checker approved - risk assessment complete',
                          });
                          setPayload((await get('/journey/approvals')).data);
                          setMessage('Approval granted successfully');
                        })}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        ✓ Approve as Sales Manager
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => run(async () => {
                          await post(`/journey/approvals/${row.id}/decide`, {
                            decision: 'REJECT',
                            role: 'COMPLIANCE',
                            actor: 'fixture:compliance@example.test',
                            reason: 'Compliance review - additional documentation required',
                          });
                          setPayload((await get('/journey/approvals')).data);
                          setMessage('Approval rejected');
                        })}
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        ✗ Reject as Compliance
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {(payload || []).filter((row: any) => row.status !== 'PENDING').length > 0 && (
            <Card title="Completed Approvals">
              <div className="space-y-2">
                {(payload || []).filter((row: any) => row.status !== 'PENDING').map((row: any) => (
                  <div key={row.id} className={`border rounded-lg p-3 ${
                    row.status === 'APPROVED' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{row.client_name}</span>
                          <Badge variant={row.status === 'APPROVED' ? 'default' : 'destructive'}>
                            {row.status}
                          </Badge>
                          <span className="text-xs text-gray-500">{row.queue}</span>
                        </div>
                        <p className="text-xs text-gray-600">{row.reason}</p>
                      </div>
                      {row.status === 'APPROVED' && (
                        <div className="text-green-600 text-2xl">✓</div>
                      )}
                      {row.status === 'REJECTED' && (
                        <div className="text-red-600 text-2xl">✗</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      {stage === 'service' && payload && (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card title="Notifications & Alerts">
              <div className="mb-3">
                <Button onClick={() => run(async () => {
                  await post('/journey/evaluate');
                  const notes = await get('/journey/notifications');
                  setPayload({ ...payload, notes: notes.data });
                })}>
                  Run Rebalance & Expiry Check
                </Button>
              </div>

              {(!payload.notes || payload.notes.length === 0) && (
                <div className="text-center py-6 bg-gray-50 rounded border border-dashed">
                  <div className="text-gray-400 mb-2">
                    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-600">No active notifications</p>
                </div>
              )}

              <div className="space-y-2">
                {(payload.notes || []).map((note: any) => {
                  const isHighPriority = note.priority === 'HIGH' || note.title.toLowerCase().includes('breach') || note.title.toLowerCase().includes('expir');
                  const isMediumPriority = note.priority === 'MEDIUM' || note.title.toLowerCase().includes('review');

                  return (
                    <div
                      key={note.id}
                      className={`rounded-lg p-3 border ${
                        isHighPriority
                          ? 'bg-red-50 border-red-200'
                          : isMediumPriority
                          ? 'bg-amber-50 border-amber-200'
                          : 'bg-blue-50 border-blue-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                          isHighPriority ? 'bg-red-500' : isMediumPriority ? 'bg-amber-500' : 'bg-blue-500'
                        }`}>
                          {isHighPriority ? '!' : isMediumPriority ? '⚠' : 'ℹ'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-semibold text-sm text-gray-900">{note.title}</h4>
                            {isHighPriority && (
                              <Badge variant="destructive" className="flex-shrink-0">HIGH</Badge>
                            )}
                            {isMediumPriority && (
                              <Badge className="bg-amber-500 flex-shrink-0">MEDIUM</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-700 mt-1">{note.body}</p>
                          <div className="mt-2 flex gap-2">
                            <Button
                              variant="secondary"
                              className="text-xs px-2 py-1"
                              onClick={() => run(async () => {
                                await post(`/journey/notifications/${note.id}/read`);
                                const notes = await get('/journey/notifications');
                                setPayload({ ...payload, notes: notes.data });
                              })}
                            >
                              Mark Read
                            </Button>
                            {isHighPriority && (
                              <Button variant="primary" className="text-xs px-2 py-1">Take Action</Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card title="Client Portfolio Overview">
              <ClientPicker leads={payload.leads || []} clientId={clientId} setClientId={selectClient} />

              {payload.holdings && (
                <div className="mt-4 space-y-4">
                  <div className="border-b pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{payload.name}</h4>
                      <Badge variant="outline">
                        {payload.holdings.length} Holdings
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Total Value: <span className="font-semibold">
                        USD {payload.holdings.reduce((sum: number, h: any) => sum + (h.value_usd || 0), 0).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Holdings Chart */}
                  {payload.holdings.length > 0 && (
                    <div>
                      <h5 className="text-xs font-semibold text-gray-700 mb-2">Allocation</h5>
                      <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                          <Pie
                            data={payload.holdings.slice(0, 6).map((h: any) => ({
                              name: h.asset_name,
                              value: h.allocation_pct,
                            }))}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value }) => `${value.toFixed(0)}%`}
                            outerRadius={60}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {payload.holdings.slice(0, 6).map((entry: any, index: number) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* Holdings Table */}
                  <div>
                    <h5 className="text-xs font-semibold text-gray-700 mb-2">Top Holdings</h5>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b bg-gray-50">
                            <th className="text-left p-2 font-semibold">Asset</th>
                            <th className="text-right p-2 font-semibold">Allocation</th>
                            <th className="text-right p-2 font-semibold">Gain</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(payload.holdings || []).slice(0, 8).map((h: any, idx: number) => (
                            <tr key={idx} className="border-b hover:bg-gray-50">
                              <td className="p-2">
                                <div className="flex items-center gap-1.5">
                                  <div
                                    className="w-2 h-2 rounded"
                                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                                  />
                                  <span className="font-medium">{h.asset_name}</span>
                                </div>
                              </td>
                              <td className="text-right p-2">{h.allocation_pct?.toFixed(1)}%</td>
                              <td className={`text-right p-2 font-semibold ${
                                (h.unrealized_gain_pct || 0) >= 0 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {(h.unrealized_gain_pct || 0) >= 0 ? '+' : ''}{h.unrealized_gain_pct?.toFixed(1)}%
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* SAA Drift Analysis */}
          {payload.saa && payload.saa.length > 0 && (
            <Card title="Strategic Asset Allocation (SAA) Monitoring">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="text-left p-3 font-semibold">Asset Class</th>
                      <th className="text-right p-3 font-semibold">Target %</th>
                      <th className="text-right p-3 font-semibold">Actual %</th>
                      <th className="text-right p-3 font-semibold">Drift</th>
                      <th className="text-center p-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(payload.saa || []).map((row: any, idx: number) => {
                      const drift = row.actual_pct - row.target_pct;
                      const isBreach = row.breach || Math.abs(drift) > 5;

                      return (
                        <tr key={idx} className={`border-b ${isBreach ? 'bg-red-50' : 'hover:bg-gray-50'}`}>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-3 h-3 rounded"
                                style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                              />
                              <span className="font-medium">{row.bucket}</span>
                            </div>
                          </td>
                          <td className="text-right p-3">{row.target_pct?.toFixed(1)}%</td>
                          <td className="text-right p-3 font-semibold">{row.actual_pct?.toFixed(1)}%</td>
                          <td className={`text-right p-3 font-semibold ${
                            Math.abs(drift) < 2 ? 'text-green-600' : Math.abs(drift) < 5 ? 'text-amber-600' : 'text-red-600'
                          }`}>
                            {drift >= 0 ? '+' : ''}{drift?.toFixed(1)}%
                          </td>
                          <td className="text-center p-3">
                            {isBreach ? (
                              <Badge variant="destructive">BREACH</Badge>
                            ) : Math.abs(drift) > 2 ? (
                              <Badge className="bg-amber-500">WARNING</Badge>
                            ) : (
                              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">OK</Badge>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {(payload.saa || []).some((row: any) => row.breach) && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
                  <div className="flex items-start gap-2">
                    <span className="text-red-600 font-bold text-lg">⚠</span>
                    <div>
                      <p className="text-sm font-semibold text-red-900">Rebalancing Required</p>
                      <p className="text-xs text-red-700 mt-1">
                        One or more asset classes have breached their target allocation limits. Consider rebalancing to bring the portfolio back within tolerance.
                      </p>
                      <Button className="mt-2 bg-red-600 hover:bg-red-700 text-xs px-2 py-1">
                        Generate Rebalancing Proposal
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          )}

          {/* Transaction History */}
          {payload.transactions && payload.transactions.length > 0 && (
            <Card title="Recent Transaction History">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="text-left p-3 font-semibold">Date</th>
                      <th className="text-left p-3 font-semibold">Type</th>
                      <th className="text-left p-3 font-semibold">Description</th>
                      <th className="text-right p-3 font-semibold">Amount (USD)</th>
                      <th className="text-left p-3 font-semibold">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(payload.transactions || []).slice(0, 10).map((txn: any, index: number) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-3 text-gray-600">{txn.date}</td>
                        <td className="p-3">
                          <Badge variant={
                            txn.type === 'BUY' ? 'default' :
                            txn.type === 'SELL' ? 'secondary' :
                            txn.type === 'DIVIDEND' ? 'outline' : 'secondary'
                          }>
                            {txn.type}
                          </Badge>
                        </td>
                        <td className="p-3 font-medium">{txn.description}</td>
                        <td className={`text-right p-3 font-mono font-semibold ${
                          txn.type === 'BUY' || txn.type === 'FEE' ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {txn.type === 'BUY' || txn.type === 'FEE' ? '-' : '+'}
                          {txn.amount_usd?.toLocaleString()}
                        </td>
                        <td className="p-3 text-xs text-gray-500">{txn.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      )}
    </PageShell>
  );
}

export function JourneyWorkspace({ stage }: { stage: Stage }) {
  return (
    <Suspense fallback={<PageShell><Loading /></PageShell>}>
      <JourneyWorkspaceInner stage={stage} />
    </Suspense>
  );
}

function ClientPicker({ leads, clientId, setClientId }: { leads: any[]; clientId: string; setClientId: (id: string) => void }) {
  if (!leads?.length) return null;
  return (
    <label className="block max-w-xs space-y-1.5 text-sm">
      <Label>Client</Label>
      <Select value={clientId} onValueChange={setClientId}>
        <SelectTrigger>
          <SelectValue placeholder="Select a client" />
        </SelectTrigger>
        <SelectContent>
          {leads.map((lead) => (
            <SelectItem key={lead.client_id} value={lead.client_id}>{lead.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}

function Discover({ stagePayload, clientId, leads, setClientId, run, reload }: any) {
  const [transcript, setTranscript] = useState('Client wants moderate growth and a retirement goal.');
  const [goalName, setGoalName] = useState('Education');
  const [goalAmount, setGoalAmount] = useState('2000000');
  const [goalDate, setGoalDate] = useState<Date | undefined>();
  const [expiry, setExpiry] = useState<Date | undefined>();
  const [docName, setDocName] = useState('kyc-refresh.pdf');
  const [docExpiry, setDocExpiry] = useState<Date | undefined>();
  const profile = stagePayload?.financial_profile;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Confirm circumstances">
        <ClientPicker leads={leads || []} clientId={clientId} setClientId={setClientId} />
        {stagePayload && (
          <div className="mt-3 text-sm">
            <div className="font-medium">{stagePayload.name} · {stagePayload.profile?.jurisdiction}</div>
            <div>RPQ {stagePayload.investor?.rpq_band} expires {stagePayload.investor?.expiry_date}</div>
            <div>CKA {stagePayload.investor?.cka_passed ? 'current' : 'missing'} · {stagePayload.investor?.investor_status}</div>
            <div>Income {profile?.annual_income_band} · assets {profile?.investable_assets_band} · objective {profile?.investment_objective}</div>
            <SectionLabel>Goals</SectionLabel>
            {(stagePayload.goals || []).map((goal: any) => (
              <div key={goal.id}>{goal.name} · {goal.progress_pct}% · USD {goal.target_usd}</div>
            ))}
            <SectionLabel>Documents</SectionLabel>
            {(stagePayload.documents || []).map((doc: any) => (
              <div key={doc.id}>{doc.type} · {doc.file_name}. {doc.note}</div>
            ))}
            <SectionLabel>Conversations</SectionLabel>
            {(stagePayload.conversations || []).map((item: any, index: number) => (
              <div key={index}>{item.date} · {item.summary}</div>
            ))}
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>RPQ expiry</Label>
                <DatePicker value={expiry} onChange={setExpiry} placeholder="Pick RPQ expiry" />
              </div>
              <div className="space-y-1.5">
                <Label>Goal target date</Label>
                <DatePicker value={goalDate} onChange={setGoalDate} placeholder="Pick a target date" />
              </div>
              <div className="space-y-1.5">
                <Label>Goal name</Label>
                <Input value={goalName} onChange={(e) => setGoalName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Goal amount (USD)</Label>
                <Input type="number" value={goalAmount} onChange={(e) => setGoalAmount(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Document name</Label>
                <Input value={docName} onChange={(e) => setDocName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Document expiry</Label>
                <DatePicker value={docExpiry} onChange={setDocExpiry} placeholder="Pick an expiry" />
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button onClick={() => run(async () => {
                await post(`/journey/clients/${clientId}/confirm-unchanged`);
                await reload();
              })}>Confirm no change</Button>
              <Button variant="secondary" onClick={() => run(async () => {
                await call('PUT', `/journey/clients/${clientId}/financial-profile`, {
                  body: {
                    annual_income_band: profile?.annual_income_band || '1M-5M',
                    investable_assets_band: profile?.investable_assets_band || '5M+',
                    liquidity_need: profile?.liquidity_need || 'MEDIUM',
                    investment_objective: profile?.investment_objective || 'Growth',
                  },
                });
                await reload();
              })}>Save four fields</Button>
              <Button variant="secondary" onClick={() => run(async () => {
                if (expiry) {
                  await call('PUT', `/journey/clients/${clientId}/investor-profile`, { body: { expiry_date: isoDate(expiry) } });
                }
                if (goalDate && goalName) {
                  await post(`/journey/clients/${clientId}/goals`, {
                    name: goalName,
                    target_usd: Number(goalAmount) || 0,
                    target_date: isoDate(goalDate),
                  });
                }
                if (docName) {
                  await post(`/journey/clients/${clientId}/documents`, {
                    file_name: docName,
                    document_type: 'KYC',
                    expires_on: isoDate(docExpiry),
                  });
                }
                await reload();
              })}>Save dates</Button>
            </div>
          </div>
        )}
      </Card>
      <Card title="Knowledge graph">
        {clientId ? <FamilyGraphPanel clientId={clientId} title="Wealth graph" subtitle="Household, holdings and the rules that apply" /> : <p>Select a client.</p>}
      </Card>
      <Card title="AI Assist">
        <div className="space-y-1.5">
          <Label>Meeting notes</Label>
          <Textarea rows={4} value={transcript} onChange={(e) => setTranscript(e.target.value)} />
        </div>
        <Button onClick={() => run(async () => {
          const proposed = await post(`/journey/clients/${clientId}/assist`, { transcript });
          await post(`/journey/clients/${clientId}/assist/accept`, { proposals: proposed.data.proposals });
          await post(`/journey/clients/${clientId}/documents`, { file_name: 'kyc-prefill.txt', document_type: 'KYC', note: 'Prefilled from the conversation' });
          await reload();
        })}>Propose and accept updates</Button>
      </Card>
    </div>
  );
}

function Recommend({ clientId, payload, setMessage, message, run, setPayload }: any) {
  const [plan, setPlan] = useState<any>(null);
  const [proposals, setProposals] = useState<any[]>([]);
  const blockers = (payload.products || [])
    .filter((product: any) => product.assessment.rating === 'RED')
    .slice(0, 3)
    .map((product: any) => ({
      code: product.product_id,
      field: 'suitability',
      config_ref: null,
      resolution: 'REVIEW' as const,
    }));
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="CIO shortlist">
        <PolicyCheckPanel blockers={blockers} context="Suitability pre-screen" />
        {(payload.products || []).map((product: any) => (
          <div key={product.product_id} className="mb-3 border-b pb-2 text-sm">
            <div className="font-medium">{product.name}</div>
            <div>{product.cio_rating} · {product.share_class} · {product.saa_bucket} · <Badge variant={product.assessment.rating === 'RED' ? 'destructive' : 'secondary'}>{product.assessment.rating}</Badge></div>
            <div>{product.rationale}</div>
            <Button variant="secondary" onClick={() => run(async () => {
              const pitch = await get(`/journey/clients/${clientId}/pitch/${product.product_id}`);
              setMessage(`${pitch.data.source === 'llm' ? 'Model' : 'Local rules'}: ${pitch.data.text}`);
            })}>Explain</Button>
          </div>
        ))}
      </Card>
      <Card title="Explain and project">
        <p className="text-sm">{message || 'Choose a product to explain it.'}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={() => run(async () => {
            const proposal = await post(`/journey/clients/${clientId}/optimise`);
            setProposals(proposal.data.items || []);
            setMessage('Generated optimized portfolio proposal');
          })}>One-click proposal</Button>
          <Button variant="secondary" onClick={() => run(async () => {
            const answer = await post('/journey/protect', { question: 'What if the client is vulnerable and the product is complex?' });
            const body = answer.data.answered ? `${answer.data.text} [${answer.data.citations.join(', ')}]` : answer.data.text;
            setMessage(`${answer.data.source === 'llm' ? 'Model' : 'Local rules'}: ${body}`);
          })}>Ask policy</Button>
          <Button variant="secondary" onClick={() => run(async () => {
            const found = await get('/journey/catalogue', { q: 'bond' });
            const planned = await call('POST', `/journey/clients/${clientId}/plan`, {
              body: {
                current_age: 50,
                retirement_age: 65,
                current_savings_usd_millions: 20,
                monthly_contribution_usd: 20000,
                target_retirement_corpus_usd_millions: 40,
                assumed_annual_return_pct: 6,
                inflation_pct: 2.5,
              },
              timeout: 28000,
            });
            const stressed = await post(`/journey/clients/${clientId}/stress`, { market_shock_pct: -10, fx_shock_pct: -5, sector_shock_pct: 0 });
            setPayload({ ...payload, search: found.data });
            setPlan(planned.data);
            setMessage(`${planned.data.projection_source === 'llm' ? 'Model commentary' : 'Calculation only'}. Stress impact USD ${stressed.data.impact_usd}.`);
          })}>Plan and stress</Button>
        </div>
        {(payload.search || []).map((product: any) => (
          <div key={product.product_id} className="text-sm">{product.name}</div>
        ))}
        {plan && (
          <div className="mt-3 text-sm">
            <div className="font-medium">USD {plan.projected_corpus_usd_millions}M nominal · USD {plan.real_projected_corpus_usd_millions}M in today&apos;s dollars</div>
            <p className="mt-1">{plan.executive_narrative || plan.summary}</p>
            <p className="mt-1">{plan.gap_analysis}</p>
            {(plan.year_by_year || []).map((row: any) => (
              <div key={row.year} className="text-xs text-neutral-600">{row.year} age {row.age}: USD {row.corpus_usd_millions}M</div>
            ))}
          </div>
        )}
        {proposals.length > 0 && (
          <div className="mt-4 border-t pt-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-gray-900">Optimized Proposals</h4>
              <Badge variant="secondary">Illustrative</Badge>
            </div>
            <div className="space-y-3">
              {proposals.map((item: any, index: number) => (
                <div key={index} className="border rounded-lg p-3 bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-sm text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {item.order_type} · {item.bucket} · Drift: {item.drift_pct}%
                      </div>
                      {item.note && (
                        <div className="text-xs text-gray-400 mt-1 italic">{item.note}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <Button onClick={() => run(async () => {
                await post('/journey/carts', {
                  client_id: clientId,
                  items: proposals.map((p: any) => ({
                    product_id: p.product_id,
                    amount_usd: 100000,
                    side: 'BUY',
                  })),
                });
                setMessage(`✓ Added ${proposals.length} item(s) to cart (illustrative, not submitted to OMS)`);
              })}>Add to Cart (Simulated)</Button>
              <Button variant="secondary" onClick={() => setProposals([])}>Clear</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

function PortfolioComparisonCharts({ current, proposed }: any) {
  // Prepare data for pie charts - group by bucket for SAA view
  const currentSAAData = current.saa.map((item: any, index: number) => ({
    name: item.bucket,
    value: parseFloat(item.actual_pct),
    valueUSD: item.value_usd,
  }));

  const proposedSAAData = proposed.saa.map((item: any, index: number) => ({
    name: item.bucket,
    value: parseFloat(item.actual_pct),
    valueUSD: item.value_usd,
  }));

  return (
    <div className="space-y-4">
      {/* Pie Charts */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h4 className="text-xs font-semibold text-gray-700 mb-2 text-center">Current Allocation</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={currentSAAData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${value.toFixed(0)}%`}
                outerRadius={70}
                fill="#8884d8"
                dataKey="value"
              >
                {currentSAAData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `${Number(value).toFixed(1)}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          <h4 className="text-xs font-semibold text-gray-700 mb-2 text-center">Proposed Allocation</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={proposedSAAData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${value.toFixed(0)}%`}
                outerRadius={70}
                fill="#8884d8"
                dataKey="value"
              >
                {proposedSAAData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `${Number(value).toFixed(1)}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 justify-center border-t pt-3">
        {currentSAAData.map((entry: any, index: number) => (
          <div key={entry.name} className="flex items-center gap-1.5 text-xs">
            <div
              className="w-3 h-3 rounded"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-gray-700">{entry.name}</span>
          </div>
        ))}
      </div>

      {/* Comparison Table */}
      <div className="border-t pt-3">
        <h4 className="text-xs font-semibold text-gray-700 mb-2">Asset Class Breakdown</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-2 font-semibold">Bucket</th>
                <th className="text-right p-2 font-semibold">Current %</th>
                <th className="text-right p-2 font-semibold">Proposed %</th>
                <th className="text-right p-2 font-semibold">Change</th>
              </tr>
            </thead>
            <tbody>
              {currentSAAData.map((currentItem: any, index: number) => {
                const proposedItem = proposedSAAData.find((p: any) => p.name === currentItem.name);
                const change = proposedItem ? proposedItem.value - currentItem.value : -currentItem.value;
                return (
                  <tr key={currentItem.name} className="border-b">
                    <td className="p-2 flex items-center gap-1.5">
                      <div
                        className="w-2 h-2 rounded"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      {currentItem.name}
                    </td>
                    <td className="text-right p-2">{currentItem.value.toFixed(1)}%</td>
                    <td className="text-right p-2">{proposedItem ? proposedItem.value.toFixed(1) : '0.0'}%</td>
                    <td className={`text-right p-2 font-semibold ${change > 0 ? 'text-green-600' : change < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                      {change > 0 ? '+' : ''}{change.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
              {/* Add any new buckets that only exist in proposed */}
              {proposedSAAData.filter((p: any) => !currentSAAData.find((c: any) => c.name === p.name)).map((proposedItem: any) => (
                <tr key={proposedItem.name} className="border-b">
                  <td className="p-2">{proposedItem.name}</td>
                  <td className="text-right p-2">0.0%</td>
                  <td className="text-right p-2">{proposedItem.value.toFixed(1)}%</td>
                  <td className="text-right p-2 font-semibold text-green-600">
                    +{proposedItem.value.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Holdings Detail */}
      <div className="border-t pt-3">
        <h4 className="text-xs font-semibold text-gray-700 mb-2">Top Holdings (Proposed)</h4>
        <div className="space-y-1">
          {proposed.holdings.slice(0, 5).map((holding: any, index: number) => (
            <div key={index} className="flex items-center justify-between text-xs p-1.5 hover:bg-gray-50 rounded">
              <span className="text-gray-700">{holding.asset_name}</span>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">{holding.allocation_pct.toFixed(1)}%</span>
                <span className="font-medium">USD {holding.value_usd?.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Act({ clientId, setClientId, leads, run }: any) {
  const [portfolioData, setPortfolioData] = useState<any>(null);
  const [cartData, setCartData] = useState<any>(null);
  const [signer, setSigner] = useState('Client in meeting');
  const [submitted, setSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<any>(null);

  useEffect(() => {
    if (!clientId) return;
    run(async () => {
      const client = await get(`/journey/clients/${clientId}`);
      setPortfolioData(client.data);
    });
  }, [clientId]);

  const simulatePortfolioImpact = (currentHoldings: any[], cartItems: any[]) => {
    // Calculate total current value
    const currentTotal = currentHoldings.reduce((sum: number, h: any) => sum + (h.value_usd || 0), 0);

    // Calculate proposed changes
    const proposedTotal = currentTotal + cartItems.reduce((sum: number, item: any) =>
      sum + (item.side === 'BUY' ? item.amount_usd : -item.amount_usd), 0
    );

    // Build proposed holdings by applying cart changes
    const proposedHoldings = [...currentHoldings];
    cartItems.forEach((item: any) => {
      const existing = proposedHoldings.find(h => h.asset_name === item.product_id);
      if (existing && item.side === 'BUY') {
        existing.value_usd = (existing.value_usd || 0) + item.amount_usd;
      } else if (item.side === 'BUY') {
        proposedHoldings.push({
          asset_name: item.product_id,
          value_usd: item.amount_usd,
          allocation_pct: 0,
          bucket: item.bucket || 'Fixed Income',
        });
      }
    });

    // Recalculate percentages
    proposedHoldings.forEach(h => {
      h.allocation_pct = ((h.value_usd || 0) / proposedTotal * 100);
    });

    // Calculate SAA bucket allocations
    const calculateSAA = (holdings: any[]) => {
      const buckets: Record<string, number> = {};
      holdings.forEach(h => {
        const bucket = h.bucket || 'Other';
        buckets[bucket] = (buckets[bucket] || 0) + (h.value_usd || 0);
      });
      const total = Object.values(buckets).reduce((sum: number, val: number) => sum + val, 0);
      return Object.entries(buckets).map(([bucket, value]) => ({
        bucket,
        actual_pct: (value / total * 100).toFixed(1),
        value_usd: value,
      }));
    };

    return {
      current: {
        total: currentTotal,
        holdings: currentHoldings,
        saa: calculateSAA(currentHoldings),
      },
      proposed: {
        total: proposedTotal,
        holdings: proposedHoldings,
        saa: calculateSAA(proposedHoldings),
      },
      changes: cartItems,
    };
  };

  const handleCreateCart = async () => {
    run(async () => {
      const cart = await post('/journey/carts', {
        client_id: clientId,
        items: [
          { product_id: 'Malaysia Sukuk 5Y', amount_usd: 500000, side: 'BUY', bucket: 'Fixed Income' },
          { product_id: 'Singapore Govt Bond', amount_usd: 300000, side: 'BUY', bucket: 'Fixed Income' },
        ],
      });
      setCartData(cart.data);
    });
  };

  const handleSignAndSubmit = async () => {
    if (!cartData?.cart_id) return;
    run(async () => {
      const signed = await post(`/journey/carts/${cartData.cart_id}/sign`, { signer_name: signer });
      const result = await post(`/journey/carts/${cartData.cart_id}/submit`);
      await call('POST', '/journey/events', { body: { stage: 'ACT', event: 'stage_completed', client_id: clientId } });
      setSubmitted(true);
      setSubmissionResult(result.data);
    });
  };

  const simulation = portfolioData?.holdings && cartData?.items
    ? simulatePortfolioImpact(portfolioData.holdings, cartData.items)
    : null;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Portfolio Simulation">
        <ClientPicker leads={leads || []} clientId={clientId} setClientId={setClientId} />

        {!portfolioData && clientId && <Loading />}

        {portfolioData && !cartData && (
          <div className="mt-3">
            <p className="text-sm text-gray-600 mb-3">
              Current portfolio value: <span className="font-semibold">USD {portfolioData.holdings?.reduce((sum: number, h: any) => sum + (h.value_usd || 0), 0).toLocaleString()}</span>
            </p>
            <Button onClick={handleCreateCart}>Create Sample Cart</Button>
          </div>
        )}

        {simulation && (
          <div className="mt-4 space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Proposed Changes</h4>
              <div className="space-y-2">
                {simulation.changes.map((item: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-blue-50 rounded border border-blue-200">
                    <div className="text-sm">
                      <div className="font-medium">{item.side} {item.product_id}</div>
                      <div className="text-xs text-gray-500">{item.bucket || 'Fixed Income'}</div>
                    </div>
                    <div className="text-sm font-semibold text-blue-700">
                      USD {item.amount_usd.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Impact Summary</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-2 bg-gray-50 rounded">
                  <div className="text-xs text-gray-500">Current Total</div>
                  <div className="font-semibold">USD {simulation.current.total.toLocaleString()}</div>
                </div>
                <div className="p-2 bg-green-50 rounded">
                  <div className="text-xs text-gray-500">After Execution</div>
                  <div className="font-semibold text-green-700">USD {simulation.proposed.total.toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      <Card title="Allocation Comparison">
        {simulation && (
          <PortfolioComparisonCharts current={simulation.current} proposed={simulation.proposed} />
        )}

        {!simulation && portfolioData && (
          <p className="text-sm text-gray-500">Create a cart to see allocation impact</p>
        )}
      </Card>

      {cartData && !submitted && (
        <Card title="Sign and Submit" className="lg:col-span-2">
          <p className="text-sm text-gray-600 mb-3">Client reviews the cart on this screen and signs before submission.</p>
          <div className="max-w-sm space-y-3">
            <div className="space-y-1.5">
              <Label>Client signature name</Label>
              <Input value={signer} onChange={(e) => setSigner(e.target.value)} />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSignAndSubmit}>Sign and Submit Order</Button>
              <Button variant="secondary" onClick={() => setCartData(null)}>Cancel</Button>
            </div>
          </div>
        </Card>
      )}

      {submitted && submissionResult && (
        <Card title="Submission Confirmed" className="lg:col-span-2">
          <div className="space-y-3">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-green-900">Order Successfully Submitted</h4>
                  <p className="text-sm text-green-700 mt-1">The order has been signed and submitted for processing.</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              <div className="p-3 border rounded">
                <div className="text-xs text-gray-500 mb-1">Submission ID</div>
                <div className="font-mono text-xs">{submissionResult.submission_id || 'N/A'}</div>
              </div>
              <div className="p-3 border rounded">
                <div className="text-xs text-gray-500 mb-1">Status</div>
                <Badge variant="secondary">{submissionResult.status || 'PENDING_APPROVAL'}</Badge>
              </div>
              <div className="p-3 border rounded">
                <div className="text-xs text-gray-500 mb-1">Signer</div>
                <div className="font-medium">{signer}</div>
              </div>
              <div className="p-3 border rounded">
                <div className="text-xs text-gray-500 mb-1">Items</div>
                <div className="font-medium">{cartData?.items?.length || 0} order(s)</div>
              </div>
            </div>

            {submissionResult.approval_required && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded">
                <p className="text-sm text-amber-800">
                  <span className="font-semibold">Approval Required:</span> This order requires compliance review before execution.
                </p>
              </div>
            )}

            <div className="flex gap-2">
              <Button onClick={() => {
                setSubmitted(false);
                setSubmissionResult(null);
                setCartData(null);
              }}>Create Another Order</Button>
              <Link href={`/journey/approvals?client=${clientId}`} className="inline-block">
                <Button variant="secondary">View Approvals</Button>
              </Link>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
