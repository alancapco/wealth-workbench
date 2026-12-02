/**
 * Information architecture — Reorganized into 3 primary workflows
 *
 * MY DAY: Daily command center with priorities, meetings, and book overview
 * CLIENTS: Client-centric workspace with all client information in one place
 * OPPORTUNITIES: Strategic pipeline management and market intelligence
 */
export interface NavItem {
  href: string;
  label: string;
  description: string;
}

export interface NavGroup {
  id: string;
  label: string;
  short: string;
  description: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'day',
    label: 'My Day',
    short: 'Day',
    description: 'Your daily command center',
    items: [
      { href: '/dashboard', label: 'Dashboard', description: 'Book performance, priorities, and meetings today' },
      { href: '/priorities', label: 'Priorities', description: 'Ranked action items across your book' },
    ],
  },
  {
    id: 'clients',
    label: 'Clients',
    short: 'Clients',
    description: 'Client-centric workspace',
    items: [
      { href: '/clients', label: 'Client List', description: 'All clients with quick metrics' },
      { href: '/journey', label: 'Journey', description: 'Client workflows and stages' },
      { href: '/meetings', label: 'Meetings', description: 'Meeting studio with AI assistance' },
      { href: '/relationships', label: 'Relationships', description: 'Family and household graphs' },
    ],
  },
  {
    id: 'opportunities',
    label: 'Opportunities',
    short: 'Opportunities',
    description: 'Strategic pipeline and market intelligence',
    items: [
      { href: '/pipeline', label: 'Pipeline', description: 'Opportunity board across all clients' },
      { href: '/market', label: 'Market Intelligence', description: 'Market data, CIO views, and research' },
      { href: '/portfolio', label: 'Book Analytics', description: 'Aggregate portfolio analysis' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    short: 'Settings',
    description: 'Configuration and admin tools',
    items: [
      { href: '/memory', label: 'Client Memory', description: 'Facts and insights' },
      { href: '/calendar', label: 'Calendar', description: 'Meetings and schedules' },
      { href: '/journey/approvals', label: 'Approvals', description: 'Review and approve orders' },
      { href: '/admin', label: 'Administration', description: 'System configuration' },
      { href: '/admin/audit', label: 'Audit Trail', description: 'Activity logs' },
      { href: '/admin/session', label: 'Session', description: 'Sign-in and access' },
    ],
  },
];

export const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) =>
  g.items.map((i) => ({ ...i, groupId: g.id, groupLabel: g.label })),
);

// /brief/{clientId} is a generated detail of the Client Briefs workspace. It
// has no literal nav entry (it needs a client id), so map it explicitly rather
// than letting it fall back to the first group and a "Detail" breadcrumb.
const BRIEF_DETAIL: NavItem = {
  href: '/briefs',
  label: 'Meeting Brief',
  description: 'Prepared pack for a specific client meeting',
};

/** Find the group that owns a pathname; used for the rail + breadcrumb. */
export function groupForPath(pathname: string): NavGroup {
  if (pathname.startsWith('/brief/')) {
    return NAV_GROUPS.find((g) => g.id === 'inspector')!;
  }
  const exact = ALL_NAV_ITEMS.filter((i) => pathname === i.href).sort(
    (a, b) => b.href.length - a.href.length,
  )[0];
  if (exact) return NAV_GROUPS.find((g) => g.id === exact.groupId)!;
  const prefix = ALL_NAV_ITEMS.filter((i) => pathname.startsWith(i.href + '/')).sort(
    (a, b) => b.href.length - a.href.length,
  )[0];
  if (prefix) return NAV_GROUPS.find((g) => g.id === prefix.groupId)!;
  return NAV_GROUPS[0];
}

export function itemForPath(pathname: string): NavItem | undefined {
  if (pathname.startsWith('/brief/')) return BRIEF_DETAIL;
  return ALL_NAV_ITEMS.filter((i) => pathname === i.href || pathname.startsWith(i.href + '/')).sort(
    (a, b) => b.href.length - a.href.length,
  )[0];
}
