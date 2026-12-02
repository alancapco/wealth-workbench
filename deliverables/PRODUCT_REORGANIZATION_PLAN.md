# Wealth Workbench - Product Reorganization Plan
## Data-Driven, Chart-First, Zero-JSON UI

## Executive Summary

**Current State Issues:**
- 6 major navigation groups + bloated admin section (17+ items)
- Fragmented Journey with 6 separate stages causing excessive context switching
- Portfolio/market data separated from client context
- Meeting studio isolated from workflow
- Admin tools mixed with developer APIs
- Features scattered across unrelated sections
- **Raw JSON displayed in multiple places (Act stage, API inspector, etc.)**
- **Insufficient data visualization - text-heavy interfaces**
- **Missing actionable insights and trend analytics**

**Target State:**
- 3 primary workflows + 1 settings area
- Client-centric information architecture
- Integrated tools within context
- Progressive disclosure of complexity
- Clear separation of RM, compliance, and admin roles
- **100% chart-first design - every metric visualized**
- **Zero JSON in production UI - all data rendered as cards, tables, or charts**
- **Real-time analytics and trend indicators throughout**
- **KPI dashboards embedded in every section**

**PRESERVED KEY FEATURES (Enhanced, Not Removed):**
1. ✅ **Knowledge Graph / Wealth Graph** - Family and entity relationships visualization
2. ✅ **Copilot Assistant** - Context-aware right sidebar with AI assistance
3. ✅ **6-Step Journey Visualization** - Prominent progress tracking and workflow demonstration

---

## Critical Preserved Features - Enhancement Strategy

### Feature 1: Copilot Assistant (Enhanced, Always Present)

**Current State:** Copilot exists but may not be consistently visible or contextual

**Enhanced State:** Persistent right sidebar (25% of screen width, collapsible)

**Copilot Panel Design:**
```
┌─────────────────────────────────────────┐
│ 🤖 COPILOT ASSISTANT                    │
├─────────────────────────────────────────┤
│                                          │
│ Context: Ahmad Rahman > Portfolio Tab   │
│                                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                          │
│ 💡 INSIGHTS                              │
│                                          │
│ • Portfolio drift increasing (-5%)      │
│   Rebalancing recommended               │
│   [Show Details]                        │
│                                          │
│ • DBS Bank dividend declared            │
│   Ex-date: Dec 15                       │
│   Impact: +$12.5K                       │
│                                          │
│ • Market opportunity: Bond yields up    │
│   Consider fixed income additions       │
│   [View Products]                       │
│                                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                          │
│ 🎯 SUGGESTED ACTIONS                     │
│                                          │
│ 1. Schedule RPQ renewal (overdue)       │
│    [Create Task]                        │
│                                          │
│ 2. Review Malaysia Sukuk opportunity    │
│    Yield: 4.2% · AAA rated              │
│    [Add to Shortlist]                   │
│                                          │
│ 3. Generate rebalancing proposal        │
│    [Run Analysis]                       │
│                                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                          │
│ 💬 ASK COPILOT                           │
│                                          │
│ [What if I increase fixed income by...]  │
│ [How does this compare to peers?]       │
│ [What's the tax impact of...]           │
│                                          │
│ Type your question...                   │
│ [________________________________]      │
│                                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                          │
│ 📊 QUICK STATS                           │
│                                          │
│ Book AUM: $412.5M                       │
│ Clients Today: 8                        │
│ Pending Tasks: 12                       │
│                                          │
│ [Collapse Panel →]                      │
└─────────────────────────────────────────┘
```

**Context-Aware Behavior:**

| Page/Tab | Copilot Shows | Example Insights |
|----------|---------------|------------------|
| My Day | Daily priorities, urgent items, meeting prep | "3 RPQs expiring this week" |
| Client Overview | Client-specific insights, next best actions | "Client satisfaction trending down" |
| Portfolio Tab | Market opportunities, drift alerts, rebalancing | "Tech sector underweight vs peers" |
| Journey > Discover | Missing profile data, document expiries | "Tax certificate expires in 30 days" |
| Journey > Advice | Product recommendations, suitability checks | "2 green products match risk profile" |
| Journey > Execution | Pre-trade checks, compliance warnings | "Order requires sales manager approval" |
| Meetings Tab | Meeting prep, talking points, follow-ups | "Discuss education goal - 78% funded" |

**Key Features:**
- **Always visible** (unless manually collapsed)
- **Context-aware** - content changes based on current page/tab
- **Actionable** - every insight has a one-click action
- **Conversational** - Ask questions in natural language
- **Real-time** - Updates as data changes
- **Persistent chat history** - Previous conversations saved

---

### Feature 2: Knowledge Graph / Wealth Graph (Enhanced Visualization)

**Current State:** Shows client and family relationships

**Enhanced State:** Interactive, multi-dimensional graph with wealth flows

**Primary Location:** Clients > Overview Tab (prominent card) + Journey > Discover (detailed view)

**Overview Tab - Quick View:**
```
┌─────────────────────────────────────────────────────────────┐
│ 🌐 WEALTH GRAPH                              [View Details →]│
├─────────────────────────────────────────────────────────────┤
│                                                               │
│           [Interactive Node Diagram]                         │
│                                                               │
│                    👤 Ahmad Rahman                           │
│                        $8.5M                                 │
│                          │                                   │
│          ┌───────────────┼───────────────┐                  │
│          │               │               │                   │
│       👤 Sarah      🏦 Rahman Trust  🏢 Business             │
│       (Spouse)         $2.1M          $1.2M                 │
│       Linked            │              Joint                 │
│                         │                                    │
│                   👦👧 Children                              │
│                   Beneficiaries                              │
│                                                               │
│ Nodes: 5 entities · Links: 6 relationships                  │
│                                                               │
│ [+ Add Entity] [Edit Relationships] [View Full Graph]       │
└─────────────────────────────────────────────────────────────┘
```

**Journey > Discover - Detailed View:**
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌐 KNOWLEDGE GRAPH - FAMILY & WEALTH STRUCTURE                                │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ [Interactive Force-Directed Graph with Zoom/Pan]                             │
│                                                                                │
│                         ┌─────────────────┐                                  │
│                         │ 👤 Ahmad Rahman │                                  │
│                         │   52 years old  │                                  │
│                         │   AUM: $8.5M    │                                  │
│                         │   Risk: Conserv │                                  │
│                         └────────┬────────┘                                  │
│                                  │                                            │
│              ┌──────────────────┼──────────────────┐                        │
│              │                  │                  │                         │
│        ┌─────▼─────┐      ┌────▼─────┐    ┌─────▼─────┐                   │
│        │👤 Sarah   │      │🏦 Rahman │    │🏢 Rahman  │                   │
│        │  Rahman   │      │   Family │    │  Trading  │                   │
│        │  (Spouse) │      │   Trust  │    │   Co Ltd  │                   │
│        │  Linked   │      │  $2.1M   │    │   $1.2M   │                   │
│        └───────────┘      └────┬─────┘    └───────────┘                   │
│                                │                                            │
│                     ┌──────────┼──────────┐                                │
│                     │                     │                                 │
│               ┌─────▼─────┐        ┌─────▼─────┐                          │
│               │👦 Son     │        │👧 Daughter│                          │
│               │Age 18     │        │Age 15     │                          │
│               │Education  │        │Education  │                          │
│               │Goal Owner │        │Goal Owner │                          │
│               └───────────┘        └───────────┘                          │
│                                                                                │
│ LEGEND                                                                        │
│ ━━━━ Direct ownership  ━ ━ ━ Beneficiary  ······ Linked account            │
│ 👤 Individual  🏦 Trust  🏢 Company  💼 Account                              │
│                                                                                │
│ ENTITY DETAILS (Click to view)                                               │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Selected: Rahman Family Trust                                           │  │
│ │                                                                          │  │
│ │ Type: Irrevocable Trust                                                 │  │
│ │ Jurisdiction: Singapore                                                 │  │
│ │ Established: 2015                                                       │  │
│ │ AUM: $2.1M                                                              │  │
│ │                                                                          │  │
│ │ Trustees:                                                                │  │
│ │ • Ahmad Rahman (Primary)                                                │  │
│ │ • Sarah Rahman (Alternate)                                              │  │
│ │                                                                          │  │
│ │ Beneficiaries:                                                           │  │
│ │ • Son (40% share)                                                       │  │
│ │ • Daughter (40% share)                                                  │  │
│ │ • Charitable remainder (20%)                                            │  │
│ │                                                                          │  │
│ │ Holdings: 8 positions (view in portfolio)                               │  │
│ │ Compliance: ✓ Current                                                   │  │
│ │ Tax Status: Reviewed Nov 2024                                           │  │
│ │                                                                          │  │
│ │ [Edit Details] [View Documents] [View Holdings]                        │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ WEALTH FLOW ANALYSIS                                                          │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Cash Flows (12 months)                                                  │  │
│ │                                                                          │  │
│ │ Ahmad → Trust:        $240K (monthly transfers)                         │  │
│ │ Trust → Education:    $180K (goal funding)                              │  │
│ │ Business → Ahmad:     $500K (dividends)                                 │  │
│ │                                                                          │  │
│ │ [Sankey Diagram showing flows]                                          │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ COMPLIANCE & CONTROLS                                                         │
│                                                                                │
│ • Cross-border restrictions: None                                            │
│ • Related party transactions: 3 flagged (all approved)                       │
│ • Tax reporting: Up to date                                                  │
│ • Beneficial ownership: Disclosed                                            │
│                                                                                │
│ [+ Add Entity] [+ Add Relationship] [Export Diagram] [Compliance Report]     │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Interactive Features:**
- **Hover** - Shows entity quick info
- **Click** - Opens detailed panel
- **Drag** - Rearrange layout
- **Zoom/Pan** - Navigate large graphs
- **Filter** - Show/hide entity types
- **Time travel** - See historical structures
- **Wealth flows** - Animated transfer visualization
- **Compliance overlay** - Highlight risky relationships

---

### Feature 3: 6-Step Journey Visualization (Always Prominent)

**Primary Display Locations:**
1. **My Day Dashboard** - Card showing all clients in journey
2. **Pipeline Page** - Funnel/Kanban view by stage
3. **Client Workspace Header** - Always visible progress bar
4. **Journey Tab** - Detailed accordion view

**Location 1: My Day - Journey Overview Card**
```
┌──────────────────────────────────────────────────────────────┐
│ 📊 JOURNEY PIPELINE                        [View Full Pipeline]│
├──────────────────────────────────────────────────────────────┤
│                                                               │
│        DISCOVER  ADVICE  EXECUTE  SERVICE  APPROVE  COMPLETE │
│                                                               │
│           │       │       │        │        │         │      │
│           2       3       1        1        0         1      │
│        clients clients client  client   clients   client    │
│                                                               │
│ [Funnel Visualization]                                        │
│                                                               │
│ ████████▓▓▓▓▓▓▓▓░░░░░░░░░░░░                               │
│ 100%    75%    50%     25%      0%        CONVERSION        │
│                                                               │
│ WEIGHTED FORECAST: $12.4M                                    │
│ Expected Closures (30d): $3.2M                               │
│                                                               │
│ TOP PRIORITY                                                  │
│ Ahmad Rahman · Execute Stage · $2M opportunity               │
│ [View Client →]                                              │
└──────────────────────────────────────────────────────────────┘
```

**Location 2: Client Workspace - Persistent Header Bar**
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Clients > Ahmad Rahman                                        [Close] [Save]  │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ WEALTH JOURNEY PROGRESS                                                       │
│                                                                                │
│ ┌────────┬────────┬────────┬────────┬────────┬────────┐                     │
│ │   1    │   2    │   3    │   4    │   5    │   6    │                     │
│ │DISCOVER│ ADVICE │EXECUTE │APPROVE │SERVICE │COMPLETE│                     │
│ │   ✓    │   ⟳    │   ·    │   ·    │   ·    │   ·    │                     │
│ │Complete│  68%   │Waiting │Waiting │Waiting │Waiting │                     │
│ │Nov 15  │Started │        │        │        │        │                     │
│ │        │Nov 28  │        │        │        │        │                     │
│ └────────┴────────┴────────┴────────┴────────┴────────┘                     │
│                                                                                │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ │                                                                                │
│ Current Stage: ADVICE & PLANNING (Day 3 of avg 5)                            │
│ Next Action: Review product recommendations → Add to cart                     │
│                                                                                │
│ [View Journey Details] [Skip to Stage ▼]                                     │
│                                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Overview  Portfolio  Journey  Meetings  Documents                            │
├──────────────────────────────────────────────────────────────────────────────┤
```

**Visual Design Elements:**

**Stage Icons & Colors:**
1. **DISCOVER** - 🔍 Blue - Information gathering
2. **ADVICE** - 💡 Purple - Planning & recommendations  
3. **EXECUTE** - ⚡ Orange - Order placement
4. **APPROVE** - ✓ Green - Compliance review
5. **SERVICE** - 🔧 Teal - Ongoing monitoring
6. **COMPLETE** - 🎯 Gray - Closed/successful

**Stage Status Indicators:**
- ✓ Complete (Green checkmark)
- ⟳ In Progress (Spinning indicator + %)
- · Not Started (Gray dot)
- ⚠ Blocked (Red warning)
- ⏸ Paused (Yellow pause)

**Location 3: Pipeline View - Full Board**
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ OPPORTUNITIES > PIPELINE BOARD                             [+ New Opportunity]│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ [Filters: All Regions ▼ | All RMs ▼ | Value > $0 ▼]          [View: Kanban ▼]│
│                                                                                │
│ ┌─────────┬─────────┬─────────┬─────────┬─────────┬─────────┐              │
│ │DISCOVER │ ADVICE  │ EXECUTE │ APPROVE │ SERVICE │COMPLETE │              │
│ │   2     │   3     │   1     │   0     │   1     │   8     │              │
│ │ $4.5M   │ $6.2M   │ $2.0M   │   -     │ $8.5M   │ $42M    │              │
│ ├─────────┼─────────┼─────────┼─────────┼─────────┼─────────┤              │
│ │         │         │         │         │         │         │              │
│ │┌───────┐│┌───────┐│┌───────┐│         │┌───────┐│┌───────┐│              │
│ ││Ahmad  ││││Tan    │││Lee    ││         ││Chen   │││Wong   ││              │
│ ││$2M    │││$2.5M  │││$2M    ││         ││$8.5M  │││$12M   ││              │
│ ││Day 3  │││Day 2  │││Day 1  ││         ││Month 2│││Done ✓ ││              │
│ ││🟡     │││🟢     │││⚠RPQ   ││         ││🟢     │││       ││              │
│ │└───────┘│└───────┘│└───────┘│         │└───────┘│└───────┘│              │
│ │         ││┌───────┐│         │         │         ││┌───────┐│              │
│ │┌───────┐│││Kumar  ││         │         │         │││Garcia ││              │
│ ││Sato   ││││$1.8M  ││         │         │         │││$8M    ││              │
│ ││$2.5M  ││││Day 5  ││         │         │         │││Done ✓ ││              │
│ ││Day 7  ││││🟡     ││         │         │         ││└───────┘│              │
│ ││🟡     │││└───────┘│         │         │         │└─────────┘              │
│ │└───────┘││┌───────┐│         │         │         │                         │
│ │         │││Kim    ││         │         │         │                         │
│ │         ││││$1.9M  ││         │         │         │                         │
│ │         ││││Day 1  ││         │         │         │                         │
│ │         ││││🟢     ││         │         │         │                         │
│ │         │││└───────┘│         │         │         │                         │
│ └─────────┴─────────┴─────────┴─────────┴─────────┴─────────┘              │
│                                                                                │
│ STAGE METRICS                                                                 │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Stage          Avg Time    Conv Rate   Value      Bottleneck          │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ Discover       8 days      85%        $4.5M      Profile completion   │  │
│ │ Advice         5 days      73%        $6.2M      Suitability reviews  │  │
│ │ Execute        2 days      95%        $2.0M      Client signatures    │  │
│ │ Approve        1 day       100%       -          No queue             │  │
│ │ Service        Ongoing     -          $8.5M      -                    │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ [Analytics Dashboard] [Export Report] [Bulk Actions]                         │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Key Journey Visualization Features:**
- **Always visible** - Header bar in client workspace
- **Interactive** - Click stage to jump to that section
- **Progress indicators** - Percentage complete, time in stage
- **Status badges** - Visual health indicators
- **Funnel metrics** - Conversion rates, drop-off analysis
- **Drag & drop** - Move clients between stages (Pipeline view)
- **Time tracking** - Days in stage vs average
- **Forecasting** - Predicted completion dates
- **Bottleneck alerts** - Highlight stages with delays

---

## Phase 1: Information Architecture Redesign

### New Primary Navigation Structure

```
┌─────────────────────────────────────────────────────────────┐
│  WORKBENCH                                                   │
├─────────────────────────────────────────────────────────────┤
│  1. MY DAY          2. CLIENTS        3. OPPORTUNITIES       │
│                                                               │
│  Settings (gear icon - top right)                           │
└─────────────────────────────────────────────────────────────┘
```

### 1. MY DAY (Consolidated Daily Workspace)

**Purpose:** Single starting point for the RM's workday - 100% visual, zero text lists

**Layout:** 3-column responsive grid with live-updating widgets

#### Column 1: Performance Dashboard

**Book Performance Scorecard**
```
┌─────────────────────────────────────────┐
│ BOOK AUM                                │
│ $412.5M          ↑ +2.3% (vs last week)│
│ [Sparkline chart showing 30-day trend] │
├─────────────────────────────────────────┤
│ CLIENTS IN JOURNEY                      │
│ 8 active         [Progress ring: 73%]  │
├─────────────────────────────────────────┤
│ YTD PERFORMANCE                         │
│ +8.4%           [Gauge chart: Green]   │
│ vs Benchmark: +2.1%                     │
├─────────────────────────────────────────┤
│ REVENUE YTD                             │
│ $1.2M           ↑ +15.2%               │
│ [Mini bar chart: Monthly breakdown]    │
└─────────────────────────────────────────┘
```

**Health Indicators (Traffic Light System)**
- 🟢 **15 clients** - Healthy (on track, no issues)
- 🟡 **3 clients** - Attention needed (approaching thresholds)
- 🔴 **2 clients** - Urgent action (breaches, expiries)

**Pipeline Velocity Chart**
- Funnel chart showing clients at each journey stage
- Average time-in-stage metrics
- Conversion rates between stages
- Forecasted closings this month

#### Column 2: Today's Priorities (Intelligent Action Queue)

**Visual Priority Cards (not text lists)**

Each priority shows:
```
┌─────────────────────────────────────────────────┐
│ 🔴 URGENT | Ahmad Rahman                        │
├─────────────────────────────────────────────────┤
│ RPQ expired 3 days ago                          │
│                                                  │
│ [!] Cannot proceed with $2M bond purchase       │
│                                                  │
│ [$8.5M AUM] [Conservative] [Singapore]         │
│                                                  │
│ SAA Drift: [Red bar: 8.2% over target]         │
│                                                  │
│ [Schedule RPQ Review] [View Profile]            │
└─────────────────────────────────────────────────┘
```

**Priority Scoring Visualization**
- Each item has urgency score (0-100) shown as:
  - Color-coded badge (Red/Amber/Green)
  - Numerical score
  - Mini icon showing issue type (clock for expiry, scale for drift, etc.)

**Smart Grouping by Category:**
- 📋 Compliance (RPQ, KYC, documents) - with countdown timers
- 📊 Portfolio Issues (SAA breaches, rebalancing) - with drift meters
- 💼 Opportunities (new leads, follow-ups) - with value indicators
- 📅 Meetings (today, preparation needed) - with time remaining

#### Column 3: Market & Meeting Intelligence

**Market Movers Affecting Your Book**
```
┌─────────────────────────────────────────┐
│ 📈 TOP PERFORMERS TODAY                 │
│                                          │
│ Singapore Banks        +2.8%             │
│ [Mini area chart]      3 clients exposed│
│                                          │
│ Malaysia Bonds         +1.2%             │
│ [Mini area chart]      5 clients exposed│
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ 📉 UNDERPERFORMERS TODAY                │
│                                          │
│ Tech Sector           -3.1%              │
│ [Mini area chart]     2 clients exposed │
│                                          │
│ Impact: -$145K across book               │
└─────────────────────────────────────────┘
```

**Meetings Today (Timeline View)**
```
┌─────────────────────────────────────────┐
│ 10:00 AM │ Ahmad Rahman                 │
│           │ [AI Brief Ready ✓]          │
│           │ Topics: RPQ renewal, SAA    │
│           │ [Open Brief] [Start Meeting]│
├──────────────────────────────────────────┤
│ 2:00 PM  │ Tan Family Office            │
│           │ [Brief Generating... 73%]   │
│           │ [Notify When Ready]          │
└─────────────────────────────────────────┘
```

**CIO House View Summary (Visual)**
- Tactical asset allocation chart (pie chart)
- Recommended overweight/underweight indicators
- Key themes (cards with icons)
- Market outlook gauge (Bullish/Neutral/Bearish)

#### Bottom: Quick Actions Dashboard
```
┌──────────────────────────────────────────────────────────┐
│  [+ New Meeting]  [Create Order]  [Run Book Scan]       │
│  [View Approvals (3)]  [Market Research]                │
└──────────────────────────────────────────────────────────┘
```

**Analytics Panel (Expandable)**
- Book composition by asset class (donut chart)
- Geographic exposure (map heatmap)
- Risk distribution (histogram)
- Client segmentation (treemap by AUM)

**Rationale:** 
- Zero lists - everything is a visual card or chart
- Color-coded for instant recognition
- Sparklines and mini-charts for trend context
- One-click actions from every insight
- Real-time updates (live WebSocket)
- No more than 3 seconds to identify what needs attention

---

### 2. CLIENTS (Client-Centric Unified View)

**Purpose:** Everything about a specific client in one place - 100% visual analytics

**Navigation Pattern:**
```
Clients → [Select Client] → Client Workspace (5 tabs)
```

**Client List View (Before selecting client):**
- **Sortable table** with inline metrics (not plain text)
- Columns: Name | AUM | YTD Return | Journey Stage | Risk Score | Last Contact
- Each cell visualized:
  - AUM: Formatted with sparkline showing 3-month trend
  - YTD Return: Color-coded (green/red) with arrow indicator
  - Journey Stage: Progress bar showing completion %
  - Risk Score: Gauge indicator (0-100)
  - Last Contact: Relative time with freshness indicator
- **Quick filters:** By stage, risk level, AUM range, region
- **Search with autocomplete**

---

## Client Workspace Tabs (Horizontal Navigation)

### Tab 1: **Overview** (Executive Dashboard)

**Purpose:** At-a-glance client health in 3 sections

#### Section A: Client Profile Card (Left 1/3)
```
┌─────────────────────────────────────────┐
│ 👤 Ahmad Rahman                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                          │
│ AUM: $8.5M        [Risk: Conservative]  │
│ [Donut: Asset mix]                      │
│                                          │
│ Singapore · HNWI · Age 52                │
│                                          │
│ 📊 Portfolio Health: 85/100             │
│ [Radial gauge - mostly green]           │
│                                          │
│ ✓ KYC Current (expires Dec 2025)        │
│ ⚠ RPQ Expired (3 days overdue)          │
│ ✓ Accredited Investor                   │
│                                          │
│ Household: 1 related entity             │
│ [Mini family tree icon]                 │
└─────────────────────────────────────────┘
```

#### Section B: Key Metrics Grid (Center 1/3)

**Performance Card**
```
┌─────────────────────────────────────────┐
│ YTD PERFORMANCE                          │
│                                          │
│        +8.4%                             │
│    ━━━━━━━━━━━━━━                      │
│   vs Benchmark: +2.1% ⬆                 │
│                                          │
│ [Line chart: Portfolio vs benchmark]    │
│ [Time selector: 1M 3M 6M YTD 1Y 3Y]    │
│                                          │
│ Best performer:                          │
│ Singapore Banks    +12.3%  🟢           │
│                                          │
│ Needs attention:                         │
│ Tech Holdings      -4.2%   🔴           │
└─────────────────────────────────────────┘
```

**Journey Progress Card**
```
┌─────────────────────────────────────────┐
│ WEALTH JOURNEY STATUS                    │
│                                          │
│ Current Stage: Recommend                 │
│ Progress: 68% complete                   │
│                                          │
│ ✓━━━━━━━━━○━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                          │
│ Discover ✓    Recommend ⟳    Act ·      │
│                                          │
│ Next Step: Review product shortlist      │
│ [Open Journey Tab]                       │
│                                          │
│ Time in current stage: 3 days            │
│ Avg time for this stage: 5 days          │
└─────────────────────────────────────────┘
```

**Activity Timeline Card**
```
┌─────────────────────────────────────────┐
│ RECENT ACTIVITY                          │
│                                          │
│ ● Today 2:30 PM                          │
│   Portfolio rebalancing proposed         │
│   Impact: -2.3% drift → -0.8% drift     │
│                                          │
│ ● Dec 1, 10:15 AM                        │
│   Meeting: Annual review completed       │
│   Duration: 45 min | AI summary ready    │
│                                          │
│ ● Nov 28, 3:00 PM                        │
│   Order executed: Malaysia Sukuk         │
│   $500K → Fixed Income bucket            │
│                                          │
│ [View Full History]                      │
└─────────────────────────────────────────┘
```

#### Section C: Quick Insights Panel (Right 1/3)

**Risk Analysis Card**
```
┌─────────────────────────────────────────┐
│ RISK DASHBOARD                           │
│                                          │
│ Overall Risk Score: 32/100               │
│ [Gauge: Conservative zone - Green]      │
│                                          │
│ Risk Factors:                            │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Concentration    [████░░░░░] 42%        │
│ Geographic       [██░░░░░░░] 28%        │
│ Currency         [███░░░░░░] 35%        │
│ Sector           [██░░░░░░░] 25%        │
│                                          │
│ ✓ Within tolerance                       │
│ ✓ Aligned with Conservative RPQ          │
└─────────────────────────────────────────┘
```

**Goals Progress Card**
```
┌─────────────────────────────────────────┐
│ FINANCIAL GOALS                          │
│                                          │
│ 🎓 Education Fund (2028)                │
│ Progress: [████████░░] 78%              │
│ $1.56M of $2M target                     │
│ ✓ On track                               │
│                                          │
│ 🏠 Property Investment (2026)           │
│ Progress: [█████░░░░░] 52%              │
│ $780K of $1.5M target                    │
│ ⚠ Needs +$120K boost                    │
│                                          │
│ 🏖️ Retirement (2035)                    │
│ Progress: [████░░░░░░] 41%              │
│ $6.2M of $15M target                     │
│ ✓ Ahead of schedule                      │
│                                          │
│ [View Detailed Plan]                     │
└─────────────────────────────────────────┘
```

**Smart Alerts Card**
```
┌─────────────────────────────────────────┐
│ ⚠ ALERTS & OPPORTUNITIES                │
│                                          │
│ 🔴 1 Critical                            │
│    RPQ expired - blocks new orders       │
│    [Schedule Review]                     │
│                                          │
│ 🟡 2 Attention                           │
│    • SAA drift exceeds 5% threshold      │
│      [Generate Rebalance]                │
│    • Market opportunity: Bonds +yields   │
│      [Review Products]                   │
│                                          │
│ 🟢 3 Completed Today                     │
│    • Meeting brief prepared              │
│    • Compliance check passed             │
│    • Statement generated                 │
└─────────────────────────────────────────┘
```

---

### Tab 2: **Portfolio & Holdings** (Full Analytics Suite)

**Purpose:** Complete portfolio analysis with interactive charts

#### Header: Portfolio Summary Bar
```
┌──────────────────────────────────────────────────────────────┐
│ Total Value: $8,547,230  ↑ +$127K (1w) | YTD: +8.4% 🟢      │
│ Cash: $425K | Invested: $8.12M | Pending Orders: $0          │
│ [Time Range: 1D 1W 1M 3M 6M YTD 1Y 3Y 5Y ALL] [Export]      │
└──────────────────────────────────────────────────────────────┘
```

#### Section 1: Performance Analysis (Full Width)

**Performance Chart (Interactive)**
```
┌──────────────────────────────────────────────────────────────┐
│                   PORTFOLIO PERFORMANCE                       │
│                                                               │
│  $8.5M ┤                                            ●         │
│        │                                        ●●            │
│  $8.0M ┤                              ●●●●●●●●               │
│        │                      ●●●●●●●●                       │
│  $7.5M ┤            ●●●●●●●●●                                │
│        │    ●●●●●●●●                                         │
│  $7.0M ┤●●●●                                                 │
│        └─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────     │
│           Jan   Mar   May   Jul   Sep   Nov   Dec           │
│                                                               │
│ Portfolio ━━━━  Benchmark ━ ━ ━  Cash ······                │
│                                                               │
│ [Toggle: Show/hide benchmark, Show/hide cash]                │
└──────────────────────────────────────────────────────────────┘
```

**Performance Metrics Grid (4 cards across)**
```
┌─────────────┬─────────────┬─────────────┬─────────────┐
│ TOTAL RETURN│ VOLATILITY  │ SHARPE RATIO│ MAX DRAWDOWN│
│    +8.4%    │    8.2%     │    1.42     │   -3.1%     │
│   ↑ +2.3pp  │   ↓ -1.1pp  │   ↑ +0.15   │   Better    │
│ vs Benchmark│ vs Benchmark│ Excellent   │ vs Benchmark│
│ [Mini chart]│ [Mini gauge]│ [Star rating]│ [Mini area] │
└─────────────┴─────────────┴─────────────┴─────────────┘
```

#### Section 2: Asset Allocation (Two columns)

**Left Column: Current Allocation**
```
┌─────────────────────────────────────────┐
│ CURRENT ALLOCATION                       │
│                                          │
│        [Pie Chart - Interactive]        │
│           🔵 Equities 45%                │
│           🟢 Fixed Income 35%            │
│           🟡 Alternatives 15%            │
│           ⚪ Cash 5%                     │
│                                          │
│ Click slice for details →               │
└─────────────────────────────────────────┘
```

**Right Column: Target SAA Comparison**
```
┌─────────────────────────────────────────┐
│ SAA DRIFT ANALYSIS                       │
│                                          │
│ Asset Class      Target  Actual  Drift   │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Equities         40%     45%    🟡 +5%   │
│ [████████░░]                            │
│                                          │
│ Fixed Income     40%     35%    🟡 -5%   │
│ [███████░░░]                            │
│                                          │
│ Alternatives     15%     15%    🟢 0%    │
│ [████████]                              │
│                                          │
│ Cash             5%      5%     🟢 0%    │
│ [████████]                              │
│                                          │
│ ⚠ 2 assets outside tolerance            │
│ [Generate Rebalancing Proposal]         │
└─────────────────────────────────────────┘
```

#### Section 3: Holdings Table (Sortable, Filterable)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ HOLDINGS (12 positions)                            [Filter] [Group by Asset] │
├────────┬──────────────┬────────┬─────────┬────────┬─────────┬────────────────┤
│ Asset  │ Name         │ Qty    │ Value   │ Alloc  │ P&L     │ Trend (30d)   │
├────────┼──────────────┼────────┼─────────┼────────┼─────────┼────────────────┤
│ 🔵 EQ  │ DBS Bank     │ 2,500  │ $1.2M   │ 14.0%  │ +12.3%  │ [📈 ↗]        │
│ 🔵 EQ  │ CapitaLand   │ 5,000  │ $980K   │ 11.5%  │ +8.1%   │ [📈 →]        │
│ 🟢 FI  │ Malaysia 5Y  │ Par    │ $2.4M   │ 28.1%  │ +2.1%   │ [📊 ↗]        │
│ 🟢 FI  │ Singapore GB │ Par    │ $590K   │ 6.9%   │ +1.8%   │ [📊 →]        │
│ 🟡 ALT │ KKR Infra    │ Units  │ $850K   │ 9.9%   │ +6.4%   │ [📈 ↗]        │
│ 🟡 ALT │ REIT Fund    │ 1,200  │ $430K   │ 5.0%   │ +4.2%   │ [📊 →]        │
│ ⚪ Cash│ SGD          │ -      │ $425K   │ 5.0%   │ +0.3%   │ [━ →]         │
├────────┴──────────────┴────────┴─────────┴────────┴─────────┴────────────────┤
│ Total: $8,547,230                               YTD: +8.4%  │ [Export CSV]  │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Features:**
- Click asset row → Opens detailed position card with:
  - Historical performance chart
  - Cost basis & tax lot details
  - News & research links
  - Buy/Sell actions
- Hover → Quick info tooltip
- Sort by any column
- Group by asset class, sector, geography
- Color-coded P&L (green positive, red negative)

#### Section 4: Advanced Analytics (Tabs within Portfolio tab)

**Geographic Exposure**
```
┌─────────────────────────────────────────┐
│ [World Map Heatmap]                      │
│                                          │
│ Singapore    45%  [████████░░] 🟢       │
│ Malaysia     28%  [█████░░░░░] 🟢       │
│ USA          15%  [███░░░░░░░] 🟢       │
│ Europe       8%   [██░░░░░░░░] 🟢       │
│ Other        4%   [█░░░░░░░░░] 🟢       │
│                                          │
│ ✓ Well diversified                       │
│ Home bias: 45% (Optimal for SG: 30-50%) │
└─────────────────────────────────────────┘
```

**Currency Exposure**
```
┌─────────────────────────────────────────┐
│ CURRENCY BREAKDOWN                       │
│                                          │
│ SGD    52%  [██████████] $4.4M          │
│ USD    28%  [█████░░░░░] $2.4M          │
│ MYR    15%  [███░░░░░░░] $1.3M          │
│ EUR    5%   [█░░░░░░░░░] $427K          │
│                                          │
│ FX Risk: Medium                          │
│ Hedged: $1.2M (USD positions)            │
│ Unhedged: $3.5M                          │
│                                          │
│ [Scenario Analysis: USD +10%]            │
└─────────────────────────────────────────┘
```

**Sector Allocation (Sunburst Chart)**
- Interactive sunburst showing hierarchy
- Inner ring: Asset class
- Outer ring: Sector/Industry
- Click to drill down
- Size = allocation %
- Color = performance

**Peer Comparison ("Investors Like Me")**
```
┌─────────────────────────────────────────┐
│ HOW YOU COMPARE TO PEERS                 │
│ (Conservative, Singapore, $5-10M AUM)    │
│                                          │
│ Your allocation vs Peer average:         │
│                                          │
│ Equities       You 45% vs Peers 42%  ✓  │
│ [████████████████████▒▒]                │
│                                          │
│ Fixed Income   You 35% vs Peers 38%  ✓  │
│ [██████████████████▒▒▒▒]                │
│                                          │
│ Alternatives   You 15% vs Peers 12%  ⚠  │
│ [████████████████████▒]                 │
│                                          │
│ Your performance vs Peers:               │
│ You: +8.4% | Peer median: +6.2% 🟢      │
│ You're in top 23rd percentile            │
│                                          │
│ [View Detailed Comparison]               │
└─────────────────────────────────────────┘
```

**Future Planner (Projections with Monte Carlo)**
```
┌──────────────────────────────────────────────────────────────┐
│ RETIREMENT PROJECTION                                        │
│                                                               │
│ $20M ┤                                     ░░░░●░░░░         │
│      │                                 ░░░░░░░░░░░░░░        │
│ $15M ┤                             ░░░░░░░░░──────░░░░░      │
│      │                         ░░░░░░░──────        ░░░░     │
│ $10M ┤                     ░░░░░──────                 ░░    │
│      │                 ░░░░──────                            │
│  $5M ┤             ░░──────                                  │
│      │     ●━━━━━━━                                          │
│   $0 ┤●━━━━                                                  │
│      └─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────       │
│         Now   5y   10y   15y   20y   25y   30y   35y       │
│                                                               │
│ ━━━━ Expected path | ░░░░ 90% confidence interval           │
│                                                               │
│ Target at age 65: $15M                                       │
│ Probability of success: 87% 🟢                               │
│                                                               │
│ AI Insight: "Current trajectory suggests reaching target     │
│ 2 years ahead of schedule. Consider discussing early         │
│ retirement options or increasing lifestyle goals."           │
│                                                               │
│ [Adjust Parameters] [Run Stress Test] [Download Report]     │
└──────────────────────────────────────────────────────────────┘
```

**Key Features:**
- **Zero JSON anywhere** - all data rendered as charts/tables
- **Interactive visualizations** - click/hover for details  
- **Real-time updates** - prices update live
- **Export capabilities** - CSV, PDF reports
- **Scenario analysis** - What-if calculators
- **Comparison tools** - vs benchmark, vs peers, vs targets

#### Tab 3: **Journey** (Consolidated workflow - Zero separate pages)

**Purpose:** Complete wealth advisory workflow in one view with progressive disclosure

**Layout:** Vertical accordion with 4 expandable sections + progress tracker

#### Journey Progress Tracker (Always Visible at Top)
```
┌──────────────────────────────────────────────────────────────────────────────┐
│                        WEALTH JOURNEY PROGRESS                                │
│                                                                                │
│  ✓━━━━━━━━━━━━━━━━━━⟳━━━━━━━━━━━━━━━━━━·━━━━━━━━━━━━━━━·━━━━━━━━━━━━━━   │
│                                                                                │
│  Discover       Advice & Planning    Execution         Service               │
│  Complete       In Progress (68%)    Not Started       Not Started           │
│  ✓ Nov 15       Started Nov 28       Waiting           Waiting               │
│                                                                                │
│  Next Action: Review product recommendations → Add to cart                   │
│                                                                                │
│  Time in stage: 3 days | Avg for similar clients: 5 days | ✓ On track      │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

#### Section 1: Discover & Profile (Expandable - Completed ✓)

**Collapsed View:**
```
┌──────────────────────────────────────────────────────────────┐
│ ✓ DISCOVER & PROFILE                          [Completed ✓]  │
│                                                               │
│ Completed Nov 15, 2024 · Last updated Nov 20                 │
│ Profile: 94% complete | Documents: 8 of 9 current            │
│                                                               │
│ [▼ Expand Details]                            [Edit Profile] │
└──────────────────────────────────────────────────────────────┘
```

**Expanded View:**
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ▼ DISCOVER & PROFILE                                        [Completed ✓]    │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ PROFILE COMPLETENESS: 94%                                                     │
│ [████████████████████████████████████████▒▒]                                 │
│                                                                                │
│ ┌─────────────────────┬─────────────────────┬─────────────────────┐         │
│ │ PERSONAL            │ FINANCIAL           │ INVESTOR PROFILE    │         │
│ │                     │                     │                     │         │
│ │ ✓ Name & Contact    │ ✓ AUM: $8.5M       │ ⚠ RPQ: Expired     │         │
│ │ ✓ Age: 52          │ ✓ Income: $500K+    │   Conservative      │         │
│ │ ✓ Singapore        │ ✓ Net Worth: $12M   │   Score: 32/100     │         │
│ │ ✓ HNWI Status      │ ✓ Liquid: $2.5M    │                     │         │
│ │                     │                     │ ✓ CKA: Passed       │         │
│ │ [Edit]             │ [Update]            │ ✓ Accredited        │         │
│ │                     │                     │                     │         │
│ │                     │                     │ [Renew RPQ Now]     │         │
│ └─────────────────────┴─────────────────────┴─────────────────────┘         │
│                                                                                │
│ FINANCIAL GOALS (3 active)                                                   │
│                                                                                │
│ 🎓 Education Fund                                                             │
│ Target: $2M by 2028 · Progress: [████████░░] 78% · On track ✓              │
│ [Projected completion: May 2028]                                              │
│                                                                                │
│ 🏠 Property Investment                                                        │
│ Target: $1.5M by 2026 · Progress: [█████░░░░░] 52% · Needs boost ⚠         │
│ [Shortfall: $120K · Suggested monthly: +$5K]                                 │
│                                                                                │
│ 🏖️ Retirement                                                                │
│ Target: $15M by 2035 · Progress: [████░░░░░░] 41% · Ahead ✓                │
│ [Projected completion: 2033 - 2 years early]                                 │
│                                                                                │
│ [+ Add New Goal]                                      [Recalculate All]      │
│                                                                                │
│ DOCUMENTS & COMPLIANCE                                                        │
│                                                                                │
│ ┌──────────────────────────────────────────────────────────┐                │
│ │ Document         Status        Expires      Action       │                │
│ ├──────────────────────────────────────────────────────────┤                │
│ │ 🟢 KYC Package   Current       Dec 2025    [View]        │                │
│ │ 🔴 RPQ Form      Expired       Nov 2024    [Renew Now]   │                │
│ │ 🟢 Accreditation Current       Permanent   [View]        │                │
│ │ 🟡 Tax Cert      Expiring Soon Jan 2025    [Update]      │                │
│ │ 🟢 ID Document   Current       2027        [View]        │                │
│ │ 🟢 Address Proof Current       Dec 2025    [View]        │                │
│ └──────────────────────────────────────────────────────────┘                │
│                                                                                │
│ [Upload Document] [Request from Client] [View All Documents]                 │
│                                                                                │
│ KNOWLEDGE GRAPH                                                               │
│ [Interactive family/entity relationship diagram]                              │
│ Ahmad Rahman ─── Spouse: Sarah Rahman                                        │
│      │                                                                         │
│      └─── Trust: Rahman Family Trust ($2.1M)                                 │
│                                                                                │
│ [Edit Relationships]                                                          │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

#### Section 2: Advice & Planning (Expandable - IN PROGRESS ⟳)

**Collapsed View:**
```
┌──────────────────────────────────────────────────────────────┐
│ ⟳ ADVICE & PLANNING                      [In Progress 68%]   │
│                                                               │
│ Started Nov 28, 2024 · 3 days in stage                       │
│ 4 products reviewed | 2 suitable | 1 needs approval          │
│                                                               │
│ Next: Review recommendations and add to cart                 │
│                                                               │
│ [▼ Expand to Review]                   [Skip to Execution →] │
└──────────────────────────────────────────────────────────────┘
```

**Expanded View:**
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ▼ ADVICE & PLANNING                                     [In Progress 68%]    │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ FINANCIAL PLAN PROJECTION                                                     │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                      30-YEAR WEALTH PROJECTION                          │  │
│ │                                                                          │  │
│ │ $20M ┤                                           ░░░●░░░               │  │
│ │      │                                      ░░░░░░░░░░░░░              │  │
│ │ $15M ┤                                  ░░░░░──────░░░░░  Target       │  │
│ │      │                              ░░░░──────      ░░                 │  │
│ │ $10M ┤                          ░░░░──────                             │  │
│ │      │                      ░░──────                                   │  │
│ │  $5M ┤              ●━━━━━━━                                           │  │
│ │      │      ●━━━━━━━                                                   │  │
│ │   $0 ┤●━━━━━                                                           │  │
│ │      └───────┬────────┬────────┬────────┬────────┬────────             │  │
│ │          Now     10y      20y      30y      40y      50y              │  │
│ │                                                                          │  │
│ │ Current trajectory: 87% success rate  🟢                                │  │
│ │ Projected retirement corpus: $16.2M (2 years early)                    │  │
│ │                                                                          │  │
│ │ [Adjust Assumptions] [Run Stress Test] [Download PDF Report]           │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ 💡 AI INSIGHT                                                                 │
│ "Based on current trajectory, Ahmad is on track to exceed retirement goal    │
│ by $1.2M. Consider: (1) early retirement at 63 instead of 65, or            │
│ (2) increasing lifestyle spending by $80K/year while maintaining targets."   │
│                                                                                │
│ PRODUCT RECOMMENDATIONS                                                       │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 🟢 SUITABLE | Malaysia Sovereign Sukuk 2029                   BOND     │  │
│ │                                                                          │  │
│ │ CIO Rating: BUY · Conservative · Islamic compliant · AAA rated         │  │
│ │                                                                          │  │
│ │ Yield: 4.2% · Duration: 5Y · Min: $250K                               │  │
│ │                                                                          │  │
│ │ Suitability: GREEN (100% match)                                         │  │
│ │ ✓ Risk level: Conservative ✓ Client preference: Sukuk ✓ Accredited    │  │
│ │                                                                          │  │
│ │ Impact: Increases Fixed Income from 35% → 38%                          │  │
│ │ SAA Drift: Improves from -5% → -2% (better alignment)                 │  │
│ │                                                                          │  │
│ │ [View Details] [Add $500K to Cart] [AI Pitch: Generate talking points] │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 🟢 SUITABLE | Singapore Banks Index Fund                      EQUITY   │  │
│ │                                                                          │  │
│ │ CIO Rating: OVERWEIGHT · Growth · Dividend yield 4.1%                  │  │
│ │                                                                          │  │
│ │ Expense ratio: 0.3% · Diversified: 20 holdings                        │  │
│ │                                                                          │  │
│ │ Suitability: GREEN (95% match)                                          │  │
│ │ ✓ Conservative suitable ✓ Singapore focus ✓ Income generating          │  │
│ │                                                                          │  │
│ │ Impact: Maintains Equity at 45% (no SAA change)                        │  │
│ │                                                                          │  │
│ │ [View Details] [Add $300K to Cart] [Compare Similar]                   │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 🟡 REVIEW NEEDED | Tech Growth Fund                           EQUITY   │  │
│ │                                                                          │  │
│ │ CIO Rating: BUY · High Growth · Tech sector concentration              │  │
│ │                                                                          │  │
│ │ 5Y Return: 18.2% · Volatility: 22% (High)                             │  │
│ │                                                                          │  │
│ │ Suitability: AMBER (requires approval)                                  │  │
│ │ ⚠ Risk higher than Conservative RPQ profile                            │  │
│ │ ⚠ Sector concentration exceeds guidelines                               │  │
│ │                                                                          │  │
│ │ Approval Required: Sales Manager + Compliance                           │  │
│ │                                                                          │  │
│ │ [View Details] [Request Approval] [Find Alternative]                   │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 🔴 NOT SUITABLE | Crypto Asset Fund                           ALT      │  │
│ │                                                                          │  │
│ │ Suitability: RED (Blocked)                                              │  │
│ │ ✗ Risk level too high for Conservative                                 │  │
│ │ ✗ Not suitable for client age/objectives                               │  │
│ │ ✗ Regulatory restriction                                                │  │
│ │                                                                          │  │
│ │ Cannot be added to cart. Consider alternatives →                        │  │
│ │                                                                          │  │
│ │ [View Why Unsuitable] [Search Conservative Alternatives]               │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ STRESS TESTING & SCENARIOS                                                    │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Run scenario analysis on proposed portfolio:                            │  │
│ │                                                                          │  │
│ │ Market Shock: [______-10%_____] ▼  FX Shock: [______-5%_____] ▼       │  │
│ │                                                                          │  │
│ │ Impact Estimate: -$487K (-5.7%)                                        │  │
│ │ Recovery Time: ~8 months (based on historical)                         │  │
│ │ Goals at Risk: None (buffer sufficient) ✓                              │  │
│ │                                                                          │  │
│ │ [Run Full Analysis] [Monte Carlo Simulation] [Historical Backtest]     │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ POLICY & COMPLIANCE CHECKS                                                    │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Check              Status     Details                                   │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ 🟢 Concentration   Pass       No single position > 15%                 │  │
│ │ 🟡 SAA Compliance  Warning    Will improve from -5% to -2%             │  │
│ │ 🟢 Suitability     Pass       2 GREEN products selected                │  │
│ │ 🟢 KYC Current     Pass       All documents valid                      │  │
│ │ 🔴 RPQ Valid       Fail       Expired - renewal required               │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ⚠ Cannot proceed to execution until RPQ renewed                              │
│ [Schedule RPQ Renewal] [Override with Approval]                              │
│                                                                                │
│ [Search More Products] [Save Draft] [Proceed to Execution →]                 │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

#### Section 3: Execution (Expandable - NOT STARTED ·)

**Collapsed View:**
```
┌──────────────────────────────────────────────────────────────┐
│ · EXECUTION                                   [Not Started]   │
│                                                               │
│ Cart: Empty · Waiting for products from Advice stage         │
│                                                               │
│ [Add products above first]                                   │
└──────────────────────────────────────────────────────────────┘
```

**Expanded View (Once products added to cart):**
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ▼ EXECUTION                                              [Ready for Order]    │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ ORDER CART (2 items)                                                          │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ BUY $500,000 · Malaysia Sovereign Sukuk 2029                    BOND   │  │
│ │ Price: $250 per unit · Quantity: 2,000 units                           │  │
│ │ Settlement: T+2 · Commission: $250                                      │  │
│ │                                                                          │  │
│ │ [Edit Amount] [Remove from Cart]                                        │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ BUY $300,000 · Singapore Banks Index Fund                      EQUITY  │  │
│ │ NAV: $15.50 per unit · Quantity: 19,355 units                         │  │
│ │ Settlement: T+2 · Commission: $150                                      │  │
│ │                                                                          │  │
│ │ [Edit Amount] [Remove from Cart]                                        │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ BEFORE & AFTER PORTFOLIO SIMULATION                                           │
│                                                                                │
│ ┌──────────────────────────────┬──────────────────────────────┐             │
│ │  CURRENT PORTFOLIO           │  AFTER EXECUTION             │             │
│ │                              │                              │             │
│ │  Total: $8,547,230           │  Total: $9,347,230           │             │
│ │                              │                              │             │
│ │  [Pie Chart]                 │  [Pie Chart]                 │             │
│ │  🔵 Equities    45%          │  🔵 Equities    45%          │             │
│ │  🟢 Fixed Inc   35%          │  🟢 Fixed Inc   38%  ⬆      │             │
│ │  🟡 Alts        15%          │  🟡 Alts        14%  ⬇      │             │
│ │  ⚪ Cash         5%          │  ⚪ Cash         3%   ⬇      │             │
│ │                              │                              │             │
│ │  SAA Drift: -5% 🟡          │  SAA Drift: -2% 🟢          │             │
│ │                              │                              │             │
│ └──────────────────────────────┴──────────────────────────────┘             │
│                                                                                │
│ IMPACT ANALYSIS                                                               │
│                                                                                │
│ ✓ Improves SAA compliance from -5% to -2%                                    │
│ ✓ Reduces portfolio volatility from 8.2% to 7.8%                            │
│ ✓ Maintains dividend yield at 4.1%                                           │
│ ✓ No concentration issues                                                     │
│ ✓ Tax-efficient (using taxable accounts)                                     │
│                                                                                │
│ ORDER SUMMARY                                                                 │
│                                                                                │
│ Total Order Value:    $800,000                                               │
│ Commissions:          $400                                                    │
│ Net Cash Required:    $800,400                                               │
│ Available Cash:       $425,000  ⚠ Insufficient                              │
│                                                                                │
│ ⚠ Need to liquidate $375,400 to fund purchases                              │
│ [Suggest Liquidation Strategy]                                               │
│                                                                                │
│ COMPLIANCE & APPROVALS                                                        │
│                                                                                │
│ Pre-Trade Checks:                                                             │
│ ✓ Suitability: Pass                                                          │
│ ✓ Concentration: Pass                                                         │
│ ✓ Client authorization: Pending signature                                    │
│ ⚠ RPQ: Requires renewal before execution                                     │
│                                                                                │
│ Required Approvals: None (standard order)                                    │
│                                                                                │
│ CLIENT SIGNATURE                                                              │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Client Name: [Ahmad Rahman___________________________]                  │  │
│ │                                                                          │  │
│ │ I confirm:                                                               │  │
│ │ ☑ I have reviewed the order details                                     │  │
│ │ ☑ I understand the risks                                                │  │
│ │ ☑ I authorize this transaction                                          │  │
│ │                                                                          │  │
│ │ [Signature Pad - Sign here]                                             │  │
│ │                                                                          │  │
│ │ Date: Dec 2, 2024 4:35 PM SGT                                           │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ [Save Draft] [Cancel] [Sign and Submit Order]                                │
│                                                                                │
│ SUBMISSION TRACKING (After submission)                                        │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ ✓ Order Submitted Successfully                                          │  │
│ │                                                                          │  │
│ │ Order ID: ORD-2024-001234                                               │  │
│ │ Submitted: Dec 2, 2024 4:36 PM                                          │  │
│ │ Status: PENDING_EXECUTION                                               │  │
│ │                                                                          │  │
│ │ Timeline:                                                                │  │
│ │ ✓ 4:36 PM - Order received                                             │  │
│ │ ⟳ 4:37 PM - Compliance check in progress                              │  │
│ │ · Pending  - Execution (ETA: 5:00 PM)                                  │  │
│ │ · Pending  - Settlement (T+2: Dec 4)                                   │  │
│ │                                                                          │  │
│ │ [Track Order] [Download Confirmation] [Email Client]                    │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

#### Section 4: Service & Monitoring (Expandable - NOT STARTED ·)

**Collapsed View:**
```
┌──────────────────────────────────────────────────────────────┐
│ · SERVICE & MONITORING                        [Not Started]   │
│                                                               │
│ Activates after first order execution                        │
└──────────────────────────────────────────────────────────────┘
```

**Expanded View (Once client has portfolio):**
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ▼ SERVICE & MONITORING                                      [Active]          │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ PORTFOLIO HEALTH DASHBOARD                                                    │
│                                                                                │
│ ┌────────────────┬────────────────┬────────────────┬────────────────┐       │
│ │ PERFORMANCE    │ SAA DRIFT      │ REBALANCING    │ ALERTS         │       │
│ │                │                │                │                │       │
│ │ YTD: +8.4%     │ [Gauge: -2%]   │ Not Required   │ 1 Medium       │       │
│ │ 🟢 On target   │ 🟢 In range    │ 🟢 Healthy     │ 🟡 Review      │       │
│ │                │                │                │                │       │
│ │ [View Detail]  │ [View Detail]  │ [View Detail]  │ [View All]     │       │
│ └────────────────┴────────────────┴────────────────┴────────────────┘       │
│                                                                                │
│ ACTIVE ALERTS & NOTIFICATIONS                                                 │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 🟡 MEDIUM PRIORITY | Fixed Income Allocation Below Target              │  │
│ │                                                                          │  │
│ │ Current: 35% | Target: 40% | Drift: -5%                                │  │
│ │                                                                          │  │
│ │ [Bar Chart showing drift over time]                                     │  │
│ │                                                                          │  │
│ │ Recommendation: Add $428K to fixed income to reach target              │  │
│ │                                                                          │  │
│ │ [Generate Rebalancing Proposal] [Snooze 30 days] [Dismiss]            │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ REBALANCING ANALYSIS                                                          │
│                                                                                │
│ Last rebalanced: Nov 15, 2024 (17 days ago)                                 │
│ Next scheduled check: Dec 15, 2024 (13 days)                                │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ DRIFT TREND (90 days)                                                   │  │
│ │                                                                          │  │
│ │  10% ┤                                                                  │  │
│ │   5% ┤        ╱╲      ╱╲                                              │  │
│ │   0% ┤━━━━━━━╱  ╲━━━━╱  ╲━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━       │  │
│ │  -5% ┤                    ╲        ╱                                   │  │
│ │ -10% ┤                     ╲━━━━━●━ You are here                      │  │
│ │      └───────┬────────┬────────┬────────┬────────┬─────                │  │
│ │          Sep     Oct     Nov     Dec                                   │  │
│ │                                                                          │  │
│ │ Tolerance band: ±5% [━━━━ Green zone ━━━━]                            │  │
│ │                                                                          │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ [Run Rebalancing Analysis] [What-If Calculator]                              │
│                                                                                │
│ TRANSACTION HISTORY (Last 30 days)                                           │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Date       Type   Description                Amount      Balance       │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ Dec 2      BUY    Malaysia Sukuk 2029      -$500,000   $8,047,230     │  │
│ │ Dec 2      BUY    SG Banks Index           -$300,000   $8,547,230     │  │
│ │ Dec 1      DIV    DBS Bank dividend        +$12,500    $8,847,230     │  │
│ │ Nov 28     SELL   Tech Fund (rebalance)    +$150,000   $8,834,730     │  │
│ │ Nov 25     INT    Bond coupon payment      +$18,400    $8,684,730     │  │
│ │                                                                          │  │
│ │ [View All Transactions] [Download Statement] [Tax Report]               │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ PERFORMANCE ATTRIBUTION                                                       │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ What drove your +8.4% YTD return?                                       │  │
│ │                                                                          │  │
│ │ Asset Allocation Effect:    +3.2%  [████░░░░░░]                       │  │
│ │ Security Selection:         +2.8%  [███░░░░░░░]                       │  │
│ │ Market Movement:            +2.1%  [███░░░░░░░]                       │  │
│ │ Currency Impact:            +0.3%  [░░░░░░░░░░]                       │  │
│ │                                                                          │  │
│ │ Top Contributors:                                                        │  │
│ │ 1. DBS Bank            +$127K (+12.3%)                                 │  │
│ │ 2. Singapore Bonds     +$84K (+8.1%)                                   │  │
│ │ 3. Malaysia Sukuk      +$52K (+5.2%)                                   │  │
│ │                                                                          │  │
│ │ Detractors:                                                              │  │
│ │ 1. Tech Holdings       -$42K (-4.2%)                                   │  │
│ │                                                                          │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ SCHEDULED REVIEWS                                                             │
│                                                                                │
│ Next portfolio review: Dec 15, 2024                                          │
│ Next rebalancing check: Dec 15, 2024                                         │
│ RPQ renewal due: Overdue ⚠                                                   │
│                                                                                │
│ [Schedule Review Meeting] [Set Custom Alerts]                                │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Key Features of Journey Tab:**
- **Progressive disclosure:** Only expand relevant sections
- **Zero separate pages:** Everything in one scrollable view
- **Context preserved:** Never leaves client workspace
- **Visual workflow:** Progress bar always visible
- **Inline actions:** Every step actionable from current view
- **Smart defaults:** Auto-advances when stage complete
- **No JSON anywhere:** All data rendered as cards/charts
- **Real-time validation:** Instant feedback on compliance
- **Before/after simulation:** Visual impact of decisions
- **Approval tracking:** Inline status, no separate page

#### Tab 4: **Meetings & Interactions** (Integrated Meeting Studio)

**Purpose:** Complete meeting lifecycle management with AI assistance

**Layout:** Timeline-based interface with upcoming and historical meetings

#### Upcoming Meetings Section

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ UPCOMING MEETINGS                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 📅 Annual Portfolio Review                                              │  │
│ │                                                                          │  │
│ │ Tomorrow, Dec 3, 2024 · 10:00 AM - 11:00 AM · Virtual                 │  │
│ │                                                                          │  │
│ │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │  │
│ │                                                                          │  │
│ │ AI MEETING BRIEF (Ready ✓)                                              │  │
│ │                                                                          │  │
│ │ 🎯 KEY TOPICS TO COVER                                                  │  │
│ │   1. RPQ Renewal (URGENT - expired 3 days ago)                         │  │
│ │   2. Portfolio Performance Review (YTD +8.4%)                           │  │
│ │   3. Education Goal Progress (78% complete)                             │  │
│ │   4. Fixed Income Rebalancing Opportunity                               │  │
│ │                                                                          │  │
│ │ 📊 PORTFOLIO SNAPSHOT                                                   │  │
│ │   AUM: $8.5M (↑ +2.3% since last meeting)                              │  │
│ │   YTD Return: +8.4% vs Benchmark +6.3%                                 │  │
│ │   [Mini performance chart]                                              │  │
│ │                                                                          │  │
│ │ ⚠ ATTENTION ITEMS                                                       │  │
│ │   • RPQ expired - blocks new investments                               │  │
│ │   • SAA drift at -5% (near threshold)                                  │  │
│ │   • Property goal needs $120K boost                                     │  │
│ │                                                                          │  │
│ │ 💡 OPPORTUNITIES                                                         │  │
│ │   • Malaysia bonds offering attractive yields                           │  │
│ │   • Singapore banks dividend season approaching                         │  │
│ │   • Tax-loss harvesting opportunity in tech holdings                    │  │
│ │                                                                          │  │
│ │ 📈 MARKET CONTEXT                                                       │  │
│ │   • Regional equities up 2.1% this month                               │  │
│ │   • Bond yields rising (favorable for fixed income)                     │  │
│ │   • SGD strengthening vs USD                                            │  │
│ │                                                                          │  │
│ │ 📝 SUGGESTED AGENDA                                                     │  │
│ │   1. Welcome & relationship check-in (5 min)                            │  │
│ │   2. Performance review with charts (10 min)                            │  │
│ │   3. RPQ renewal discussion (10 min)                                    │  │
│ │   4. Goal progress and adjustments (15 min)                             │  │
│ │   5. Rebalancing recommendations (10 min)                               │  │
│ │   6. Q&A and next steps (10 min)                                        │  │
│ │                                                                          │  │
│ │ 🗣️ TALKING POINTS                                                       │  │
│ │   "Ahmad, your portfolio has outperformed the benchmark by 2.1% YTD    │  │
│ │   thanks to our Singapore banks position. I'd like to discuss           │  │
│ │   renewing your RPQ today and show you some attractive bond             │  │
│ │   opportunities that align with your conservative profile..."           │  │
│ │                                                                          │  │
│ │ [Download PDF Brief] [Email to Client] [Add to Agenda]                 │  │
│ │                                                                          │  │
│ │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │  │
│ │                                                                          │  │
│ │ MEETING ACTIONS                                                          │  │
│ │                                                                          │  │
│ │ [Start Recording] [Screen Share: Portfolio] [Open Presentation]        │  │
│ │ [Join Video Call] [Reschedule] [Cancel]                                │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Active Meeting Interface

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🔴 RECORDING IN PROGRESS                                     [Stop Recording] │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ Meeting Duration: 23:45                                                       │
│                                                                                │
│ LIVE TRANSCRIPT (AI-generated)                                                │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ [23:30] Ahmad Rahman:                                                   │  │
│ │ "Yes, I'm definitely interested in renewing my RPQ. What's the         │  │
│ │ process?"                                                                │  │
│ │                                                                          │  │
│ │ [23:45] You:                                                            │  │
│ │ "Great, I can email you the form right after this call. It typically   │  │
│ │ takes about 15 minutes to complete online..."                           │  │
│ │                                                                          │  │
│ │ [Auto-scroll to bottom]                                                 │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ AI ASSISTANT (Real-time suggestions)                                          │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 💡 SUGGESTED NEXT TOPIC                                                 │  │
│ │                                                                          │  │
│ │ "You've covered RPQ renewal ✓. Consider discussing the education       │  │
│ │ goal next - it's 78% funded and on track."                             │  │
│ │                                                                          │  │
│ │ [Show Goal Progress Chart] [Skip to Next Topic]                        │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ QUICK ACTIONS                                                                 │
│                                                                                │
│ [Share Screen: Portfolio] [Share: Performance Chart] [Create Action Item]    │
│ [Flag Important Moment] [Add Note]                                           │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Post-Meeting Summary

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ MEETING SUMMARY                                                                │
│ Annual Portfolio Review · Dec 3, 2024 · 47 minutes                           │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ AI-GENERATED SUMMARY                                                          │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 📋 EXECUTIVE SUMMARY                                                    │  │
│ │                                                                          │  │
│ │ Productive annual review with Ahmad Rahman. Key outcomes:               │  │
│ │                                                                          │  │
│ │ ✓ Reviewed YTD performance (+8.4%, outperforming benchmark)            │  │
│ │ ✓ Client agreed to renew RPQ (action item created)                     │  │
│ │ ✓ Discussed fixed income rebalancing opportunity                        │  │
│ │ ✓ Client interested in Malaysia Sukuk recommendation                    │  │
│ │ ⚠ Client concerned about property goal timing                          │  │
│ │                                                                          │  │
│ │ Client Sentiment: Positive 🟢                                           │  │
│ │ Engagement Level: High (asked 8 questions)                              │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ KEY DISCUSSION POINTS                                                         │
│                                                                                │
│ 1️⃣ Portfolio Performance (12 minutes)                                        │
│    • Client pleased with +8.4% YTD return                                    │
│    • Appreciated outperformance vs benchmark                                 │
│    • Asked about tech holdings underperformance                              │
│                                                                                │
│ 2️⃣ RPQ Renewal (8 minutes)                                                   │
│    • Client agreed to renew immediately                                      │
│    • Will complete online form within 48 hours                               │
│    • Understands it's required for new investments                           │
│                                                                                │
│ 3️⃣ Rebalancing Discussion (15 minutes)                                       │
│    • Reviewed SAA drift (-5% in fixed income)                               │
│    • Presented Malaysia Sukuk opportunity                                     │
│    • Client interested, wants prospectus                                      │
│                                                                                │
│ 4️⃣ Goals Review (10 minutes)                                                 │
│    • Education goal on track (78%)                                           │
│    • Property goal needs acceleration                                         │
│    • Client open to increasing monthly contributions                          │
│                                                                                │
│ DECISIONS MADE                                                                │
│                                                                                │
│ ✓ Renew RPQ within 48 hours                                                  │
│ ✓ Proceed with $500K Malaysia Sukuk investment (pending RPQ)                 │
│ ✓ Increase property goal contribution by $5K/month                           │
│ ✓ Schedule quarterly reviews instead of annual                                │
│                                                                                │
│ ACTION ITEMS                                                                  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Owner    Task                                   Due Date    Status      │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ Client   Complete RPQ renewal form              Dec 5      [Pending]   │  │
│ │ You      Email Malaysia Sukuk prospectus        Dec 3      [Done ✓]    │  │
│ │ You      Prepare rebalancing proposal           Dec 4      [Pending]   │  │
│ │ Client   Review and sign proposal               Dec 6      [Pending]   │  │
│ │ You      Schedule Q1 2025 review                Dec 10     [Pending]   │  │
│ │ You      Adjust goal contribution settings      Dec 3      [Done ✓]    │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ PROFILE UPDATES (Auto-detected changes to verify)                             │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Field                  Old Value        New Value        Action         │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ Meeting Frequency      Annual          Quarterly        [Accept] [Reject]│ │
│ │ Property Goal Monthly  $10,000         $15,000          [Accept] [Reject]│ │
│ │ Email Preference       Monthly         Weekly           [Accept] [Reject]│ │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ [Accept All Changes] [Review Individually]                                    │
│                                                                                │
│ SENTIMENT ANALYSIS                                                            │
│                                                                                │
│ ┌──────────────────────────────┐                                             │
│ │ Client Satisfaction: 92/100   │                                             │
│ │ [Gauge: Excellent - Green]    │                                             │
│ │                               │                                             │
│ │ Indicators:                   │                                             │
│ │ ✓ Positive language (87%)     │                                             │
│ │ ✓ High engagement              │                                             │
│ │ ✓ Agreed to recommendations   │                                             │
│ │ ✓ Scheduled next meeting      │                                             │
│ └──────────────────────────────┘                                             │
│                                                                                │
│ ATTACHMENTS & RESOURCES                                                       │
│                                                                                │
│ 📄 Full transcript (47 minutes, 8,420 words)                                 │
│ 🎥 Video recording (1.2 GB)                                                   │
│ 📊 Presentation slides shared (12 pages)                                      │
│ 📈 Portfolio performance report (PDF)                                         │
│                                                                                │
│ [Download All] [Email to Client] [Add to CRM]                                │
│                                                                                │
│ [Create Follow-up Meeting] [Generate Client Email] [Close]                   │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Meeting History Timeline

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ INTERACTION HISTORY                                            [Filter] [Search]│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ ● Dec 3, 2024 · Meeting (47 min)                                             │
│   Annual Portfolio Review                                                      │
│   📊 Satisfaction: 92/100 · 6 action items · 3 decisions                     │
│   [View Summary] [Download Recording]                                         │
│                                                                                │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                                │
│ ○ Nov 28, 2024 · Email                                                        │
│   Sent: Product recommendation (Malaysia Sukuk)                               │
│   Status: Opened (Nov 29) · Clicked prospectus link                          │
│   [View Email] [Client Response]                                              │
│                                                                                │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                                │
│ ○ Nov 20, 2024 · Phone Call (12 min)                                         │
│   Discussed RPQ expiry concern                                                │
│   📝 Notes: Client traveling, will renew after return                         │
│   [View Notes]                                                                │
│                                                                                │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                                │
│ ● Nov 15, 2024 · Meeting (35 min)                                            │
│   Quarterly Portfolio Check-in                                                │
│   📊 Satisfaction: 88/100 · 2 action items                                   │
│   [View Summary]                                                              │
│                                                                                │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                                │
│ [Load More History]                                                           │
│                                                                                │
│ STATISTICS (Last 12 months)                                                   │
│                                                                                │
│ ┌────────────────┬────────────────┬────────────────┬────────────────┐       │
│ │ MEETINGS       │ EMAILS         │ PHONE CALLS    │ AVG RESPONSE   │       │
│ │ 8 (target: 4)  │ 24 sent        │ 6 calls        │ 4.2 hours      │       │
│ │ [Bar chart]    │ 95% open rate  │ Avg: 15 min    │ 🟢 Excellent   │       │
│ └────────────────┴────────────────┴────────────────┴────────────────┘       │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Key Features:**
- **AI-powered briefs** - Auto-generated from client data
- **Live transcription** - Real-time meeting notes
- **Sentiment analysis** - Track client satisfaction
- **Auto-detected changes** - Profile updates from conversations
- **Action item tracking** - Automated follow-up management
- **Rich history** - Timeline of all interactions
- **Zero manual notes** - AI generates everything

#### Tab 5: **Documents & Compliance** (Centralized Repository)

**Purpose:** All client documents and compliance status in one place

**Layout:** Grid view with filtering + compliance dashboard

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ DOCUMENTS & COMPLIANCE                                       [Upload Document]│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ COMPLIANCE STATUS DASHBOARD                                                   │
│                                                                                │
│ ┌────────────────┬────────────────┬────────────────┬────────────────┐       │
│ │ OVERALL STATUS │ DOCUMENTS      │ EXPIRING SOON  │ OVERDUE        │       │
│ │                │                │                │                │       │
│ │   🟡 Review    │   8 of 9      │      1         │      1         │       │
│ │   Needed       │   Current      │   Document     │  Document      │       │
│ │                │                │                │                │       │
│ │ [Gauge: 89%]   │ [Progress bar] │ [Icon: ⚠]     │ [Icon: 🔴]     │       │
│ └────────────────┴────────────────┴────────────────┴────────────────┘       │
│                                                                                │
│ REQUIRED DOCUMENTS                                                            │
│                                                                                │
│ [Filters: All Types ▼ | All Status ▼]                      [Sort: Expiry ▼]  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                                                                          │  │
│ │ 🔴 RPQ ASSESSMENT                                        [Action Required]│  │
│ │                                                                          │  │
│ │ Status: Expired 3 days ago                                              │  │
│ │ Last Updated: Nov 20, 2024                                              │  │
│ │ Valid Until: Nov 30, 2024                                               │  │
│ │                                                                          │  │
│ │ Impact: Blocks new investment orders                                    │  │
│ │                                                                          │  │
│ │ [View Document] [Renew Now] [Request from Client]                       │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                                                                          │  │
│ │ 🟡 TAX CERTIFICATE                                      [Expiring Soon]  │  │
│ │                                                                          │  │
│ │ Status: Current (expires in 29 days)                                    │  │
│ │ Uploaded: Jan 15, 2024                                                  │  │
│ │ Valid Until: Jan 31, 2025                                               │  │
│ │ File: ahmad-rahman-tax-cert-2024.pdf (847 KB)                          │  │
│ │                                                                          │  │
│ │ [View Document] [Download] [Set Reminder] [Upload New Version]         │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                                                                          │  │
│ │ 🟢 KYC PACKAGE                                              [Current]    │  │
│ │                                                                          │  │
│ │ Status: Current                                                          │  │
│ │ Uploaded: Dec 20, 2023                                                  │  │
│ │ Valid Until: Dec 20, 2025                                               │  │
│ │ Contains: ID, Address proof, Source of funds                            │  │
│ │                                                                          │  │
│ │ [View Package (3 documents)] [Download All] [Update]                    │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                                                                          │  │
│ │ 🟢 ACCREDITATION LETTER                                     [Current]    │  │
│ │                                                                          │  │
│ │ Status: Permanent                                                        │  │
│ │ Uploaded: Mar 2, 2020                                                   │  │
│ │ Valid Until: No expiry                                                   │  │
│ │                                                                          │  │
│ │ [View Document] [Download]                                              │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ADDITIONAL DOCUMENTS (12 items)                                [Show All]     │
│                                                                                │
│ • Investment mandate (Signed Aug 2023)                                        │
│ • Privacy consent (Signed Dec 2023)                                           │
│ • FATCA declaration (Filed Jan 2024)                                          │
│ • Meeting notes (15 documents)                                                │
│                                                                                │
│ COMPLIANCE AUDIT TRAIL                                                        │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Date       Event                           Actor              Status    │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ Dec 2      Document review completed       Compliance RM      ✓        │  │
│ │ Nov 30     RPQ expired                     System Alert       ⚠        │  │
│ │ Nov 20     Tax cert renewal reminder sent  System             ✓        │  │
│ │ Nov 15     Annual compliance review        Senior RM          ✓        │  │
│ │ Oct 1      Quarterly check completed       Compliance RM      ✓        │  │
│ │                                                                          │  │
│ │ [View Full Audit Trail] [Export Report]                                 │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ AUTOMATED REMINDERS                                                           │
│                                                                                │
│ ✓ Email reminders set for expiring documents (30 days before)                │
│ ✓ Client notifications enabled                                                │
│ ✓ Compliance team cc'd on critical items                                      │
│                                                                                │
│ [Configure Reminders] [Bulk Upload] [Generate Compliance Report]             │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Key Features:**
- **Traffic light system** - 🟢 Current, 🟡 Expiring, 🔴 Overdue
- **Impact indicators** - Shows what's blocked by missing docs
- **Automated reminders** - System sends alerts
- **Audit trail** - Complete history of document events
- **Bulk operations** - Upload/download multiple docs
- **Version control** - Track document updates

---

### 3. OPPORTUNITIES (Strategic Pipeline Management)

**Purpose:** Book-level opportunity management and business development

**Layout:** 3 sub-sections with analytics

#### Section A: Pipeline Board (Enhanced Current Version)

Already detailed in "6-Step Journey Visualization" above. Key additions:

**Pipeline Analytics Dashboard:**
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ PIPELINE ANALYTICS                                            [Export Report]│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ ┌────────────────┬────────────────┬────────────────┬────────────────┐       │
│ │ TOTAL PIPELINE │ WEIGHTED       │ 30-DAY         │ CONVERSION     │       │
│ │                │ FORECAST       │ CLOSURES       │ RATE           │       │
│ │   15 clients   │   $23.2M       │   $3.2M        │    78%         │       │
│ │   ↑ +2 (1w)    │   ↑ +$1.5M     │   Expected     │   ↑ +3pp      │       │
│ │                │                │                │                │       │
│ │ [Bar chart]    │ [Line chart]   │ [Gauge]        │ [Trend line]   │       │
│ └────────────────┴────────────────┴────────────────┴────────────────┘       │
│                                                                                │
│ STAGE VELOCITY (Days in each stage)                                          │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                                                                          │  │
│ │ 15 days ┤                                                               │  │
│ │         │                                                               │  │
│ │ 10 days ┤        ■                                                      │  │
│ │         │        ■                                                      │  │
│ │  5 days ┤   ■    ■    ■    ■                                          │  │
│ │         │   ■    ■    ■    ■                                          │  │
│ │  0 days ┤───┼────┼────┼────┼────┼────                                 │  │
│ │         Discover Advice Exec Approve Service                           │  │
│ │                                                                          │  │
│ │ ■ Your book average  ━━━ Firm benchmark                                │  │
│ │                                                                          │  │
│ │ Insight: Your "Advice" stage is 2 days faster than firm average        │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ BOTTLENECK ANALYSIS                                                           │
│                                                                                │
│ Top delays:                                                                   │
│ 1. RPQ renewals (avg delay: 5 days) - 3 clients affected                    │
│ 2. Document collection (avg delay: 3 days) - 2 clients                      │
│ 3. Approval queues (avg delay: 1 day) - 1 client                            │
│                                                                                │
│ [Generate Action Plan]                                                        │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Section B: Market Intelligence (Relocated from Market & CIO)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ MARKET INTELLIGENCE                                      [CIO Research Portal]│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ MARKET OVERVIEW (Real-time)                                                   │
│                                                                                │
│ ┌────────────────┬────────────────┬────────────────┬────────────────┐       │
│ │ EQUITIES       │ FIXED INCOME   │ FX RATES       │ COMMODITIES    │       │
│ │                │                │                │                │       │
│ │ STI: 3,245     │ 10Y SGD: 2.8%  │ USDSGD: 1.35   │ Gold: $2,045   │       │
│ │ ↑ +1.2% (1D)   │ ↓ -0.05% (1D)  │ ↑ +0.3% (1D)   │ ↑ +0.8% (1D)   │       │
│ │                │                │                │                │       │
│ │ [Mini chart]   │ [Mini chart]   │ [Mini chart]   │ [Mini chart]   │       │
│ └────────────────┴────────────────┴────────────────┴────────────────┘       │
│                                                                                │
│ CIO HOUSE VIEW                                                                │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                                                                          │  │
│ │ TACTICAL ASSET ALLOCATION                                               │  │
│ │                                                                          │  │
│ │ [Donut Chart with recommendations]                                      │  │
│ │                                                                          │  │
│ │ Equities:        40% (↑ Overweight vs neutral 35%)                     │  │
│ │ Fixed Income:    35% (→ Neutral)                                       │  │
│ │ Alternatives:    15% (↓ Underweight vs neutral 20%)                    │  │
│ │ Cash:            10% (→ Neutral)                                        │  │
│ │                                                                          │  │
│ │ Rationale: Positive on regional equities given earnings growth.         │  │
│ │ Bonds attractive after recent yield rises. Reduce alternatives          │  │
│ │ exposure given liquidity concerns.                                       │  │
│ │                                                                          │  │
│ │ Updated: Dec 1, 2024 · Next review: Jan 2025                           │  │
│ │                                                                          │  │
│ │ [View Full Report] [Compare to My Book]                                 │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ KEY THEMES & OPPORTUNITIES                                                    │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 🔥 HOT | Rising Bond Yields Create Entry Points                        │  │
│ │                                                                          │  │
│ │ 10Y yields up 50bps this quarter. Singapore and Malaysia govt          │  │
│ │ bonds now offering 2.8-4.2% yields. Attractive for conservative        │  │
│ │ portfolios seeking income.                                              │  │
│ │                                                                          │  │
│ │ Client Impact: 8 clients have fixed income underweight                  │  │
│ │ Products: 12 suitable bonds available                                   │  │
│ │                                                                          │  │
│ │ [View Products] [Affected Clients]                                      │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 📈 TRENDING | Singapore Banks Dividend Season                          │  │
│ │                                                                          │  │
│ │ DBS, OCBC, UOB declaring dividends Dec-Feb. Expected yields 4-5%.      │  │
│ │ Ex-dates approaching.                                                    │  │
│ │                                                                          │  │
│ │ Client Impact: 12 clients hold Singapore bank stocks                    │  │
│ │ Income opportunity: ~$245K total dividends expected                     │  │
│ │                                                                          │  │
│ │ [View Holdings] [Client List]                                           │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ SECTOR ROTATION ANALYSIS                                                      │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                                                                          │  │
│ │ Performance (3M)          Recommendation                                │  │
│ │                                                                          │  │
│ │ Banks          +8.2%      🟢 OVERWEIGHT   "Strong earnings growth"     │  │
│ │ REITs          +3.1%      🟢 OVERWEIGHT   "Yield attractive"           │  │
│ │ Tech           -2.4%      🟡 NEUTRAL      "Wait for entry"             │  │
│ │ Healthcare     +1.5%      🟢 OVERWEIGHT   "Defensive play"             │  │
│ │ Industrials    +2.8%      🟡 NEUTRAL      "Fairly valued"              │  │
│ │                                                                          │  │
│ │ [Heatmap visualization]                                                 │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ NEWS & RESEARCH                                                               │
│                                                                                │
│ [Latest CIO Reports] [Market Commentary] [Product Updates]                    │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Section C: Book Analytics (NEW - Strategic View)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ BOOK ANALYTICS                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ BOOK OVERVIEW                                                                 │
│                                                                                │
│ ┌────────────────┬────────────────┬────────────────┬────────────────┐       │
│ │ TOTAL AUM      │ ACTIVE CLIENTS │ YTD REVENUE    │ GROWTH RATE    │       │
│ │                │                │                │                │       │
│ │  $412.5M       │      42        │   $1.24M       │    +12.3%      │       │
│ │  ↑ +2.3% (1M)  │   ↑ +3 (1M)    │   ↑ +15.2%     │   YoY          │       │
│ │                │                │                │                │       │
│ │ [Area chart]   │ [Bar chart]    │ [Line chart]   │ [Gauge]        │       │
│ └────────────────┴────────────────┴────────────────┴────────────────┘       │
│                                                                                │
│ CLIENT SEGMENTATION                                                           │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │                                                                          │  │
│ │ [Treemap: Size = AUM, Color = Risk profile]                            │  │
│ │                                                                          │  │
│ │ ┌─────────────────────┬──────────────┬─────────────┐                  │  │
│ │ │ AHMAD RAHMAN        │ TAN FAMILY   │ LEE CORP    │                  │  │
│ │ │ $8.5M              │ $12.2M       │ $6.8M       │                  │  │
│ │ │ Conservative       │ Balanced     │ Growth      │                  │  │
│ │ ├─────────────────────┴──────────────┴─────────────┤                  │  │
│ │ │ 15 smaller clients...                            │                  │  │
│ │ └──────────────────────────────────────────────────┘                  │  │
│ │                                                                          │  │
│ │ Click to view client                                                    │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ AGGREGATE EXPOSURE                                                            │
│                                                                                │
│ ┌──────────────────────────┬──────────────────────────┐                     │
│ │ ASSET ALLOCATION         │ GEOGRAPHIC DISTRIBUTION  │                     │
│ │                          │                          │                     │
│ │ [Pie Chart]              │ [Map Heatmap]            │                     │
│ │                          │                          │                     │
│ │ Equities:    45% $186M   │ Singapore:  52% $214M    │                     │
│ │ Fixed Inc:   35% $144M   │ Malaysia:   18% $74M     │                     │
│ │ Alts:        15% $62M    │ USA:        15% $62M     │                     │
│ │ Cash:         5% $21M    │ Europe:     10% $41M     │                     │
│ │                          │ Other:       5% $21M     │                     │
│ └──────────────────────────┴──────────────────────────┘                     │
│                                                                                │
│ RISK ANALYSIS                                                                 │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Book Risk Score: 42/100 (Moderate)                                      │  │
│ │                                                                          │  │
│ │ Concentration Risk:  [████████░░] 38/100  Acceptable                   │  │
│ │ Top 10 clients = 68% of AUM (threshold: 70%)                           │  │
│ │                                                                          │  │
│ │ Sector Concentration: [█████░░░░░] 25/100  Low                        │  │
│ │ No sector > 20% of book                                                 │  │
│ │                                                                          │  │
│ │ Geographic Risk:     [███████░░░] 32/100  Low                          │  │
│ │ Regional exposure diversified                                            │  │
│ │                                                                          │  │
│ │ Compliance Risk:     [████████░░] 45/100  Moderate                     │  │
│ │ 3 clients with expired RPQs                                             │  │
│ │                                                                          │  │
│ │ [View Detailed Risk Report]                                             │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ PERFORMANCE ATTRIBUTION (Book-level)                                          │
│                                                                                │
│ Book Return (YTD): +7.2%                                                      │
│                                                                                │
│ What drove it?                                                                │
│ • Asset allocation:  +2.8%  [████░░░░░░]                                    │
│ • Security selection: +2.1%  [███░░░░░░░]                                    │
│ • Market movement:   +2.0%  [███░░░░░░░]                                    │
│ • Currency impact:   +0.3%  [░░░░░░░░░░]                                    │
│                                                                                │
│ Top contributing clients:                                                     │
│ 1. Tan Family (+18.2% return, +$1.8M value add)                             │
│ 2. Lee Corp (+12.4% return, +$680K value add)                               │
│ 3. Ahmad Rahman (+8.4% return, +$650K value add)                            │
│                                                                                │
│ [View Full Attribution] [Client Comparison]                                   │
│                                                                                │
│ GROWTH OPPORTUNITIES                                                          │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ 💰 WALLET SHARE ANALYSIS                                                │  │
│ │                                                                          │  │
│ │ Estimated client total wealth: $820M                                    │  │
│ │ Your AUM: $412M (50% wallet share)                                      │  │
│ │                                                                          │  │
│ │ [Bar chart showing potential vs current]                                │  │
│ │                                                                          │  │
│ │ Top opportunities for wallet share expansion:                            │  │
│ │ 1. Ahmad Rahman (40% share → 60% potential = +$3.4M)                   │  │
│ │ 2. Kumar Family (30% share → 50% potential = +$2.8M)                   │  │
│ │ 3. Chen Holdings (55% share → 75% potential = +$3.2M)                  │  │
│ │                                                                          │  │
│ │ [View Action Plan]                                                       │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ [Export Book Report] [Schedule Review] [Set Targets]                         │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Key Features:**
- **Book-level aggregation** - See entire portfolio at once
- **Treemap visualization** - Interactive client segmentation
- **Risk scoring** - Automated concentration analysis
- **Performance attribution** - Understand what drives returns
- **Growth analytics** - Wallet share and expansion opportunities
- **Benchmarking** - Compare to firm averages

---

**Rationale for OPPORTUNITIES Section:**
- Separates strategic planning from daily client work
- Market data accessible where it's used for decision-making
- Book analytics help with portfolio management and growth
- Pipeline board remains central to workflow

---

### 4. SETTINGS (Gear Icon - Top Right, Role-Based)

**Purpose:** Secondary tools, admin, and system configuration - organized by role

**Access:** Click gear icon (⚙️) in top right corner

**Navigation:** Tabbed interface with role-based sections

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ SETTINGS                                                            [Close ×] │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│ [My Settings] [Approvals] [Administration] [Developer Tools ▼]               │
│                                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
```

#### Tab 1: My Settings (For All Users)

```
│ MY SETTINGS                                                                   │
│                                                                                │
│ PROFILE & PREFERENCES                                                         │
│                                                                                │
│ Name: John Smith (Relationship Manager)                                       │
│ Email: john.smith@bank.com                                                    │
│ Region: Singapore                                                              │
│                                                                                │
│ NOTIFICATION PREFERENCES                                                      │
│                                                                                │
│ ☑ Email notifications for urgent items                                       │
│ ☑ Desktop notifications in-app                                               │
│ ☑ Daily digest at 8:00 AM                                                    │
│ ☑ Client meeting reminders (1 hour before)                                   │
│ ☐ Market alerts (CIO updates)                                                │
│                                                                                │
│ [Save Preferences]                                                            │
│                                                                                │
│ MY CALENDAR                                                                   │
│                                                                                │
│ [Calendar integration with meetings]                                          │
│ Connected: Outlook Calendar ✓                                                │
│ [Sync Settings]                                                               │
│                                                                                │
│ DRAFT MESSAGES                                                                │
│                                                                                │
│ You have 3 draft emails saved                                                │
│ [View Drafts]                                                                 │
│                                                                                │
│ CLIENT MEMORY MANAGEMENT                                                      │
│                                                                                │
│ Personal notes and insights about clients                                     │
│ [Manage Memory Bank]                                                          │
│                                                                                │
│ WORKFLOW HISTORY                                                              │
│                                                                                │
│ View your recent activities and workflows                                     │
│ [View History]                                                                │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Tab 2: Approvals (For Compliance/Managers)

```
│ APPROVALS & COMPLIANCE                                                        │
│                                                                                │
│ APPROVAL QUEUE                                                                │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ PENDING YOUR APPROVAL (3 items)                                         │  │
│ │                                                                          │  │
│ │ 🟡 Ahmad Rahman - $800K Order                                           │  │
│ │    Requires sales manager approval                                      │  │
│ │    [Review Order] [Approve] [Reject]                                    │  │
│ │                                                                          │  │
│ │ 🟡 Lee Corp - Complex Product                                           │  │
│ │    Requires compliance review                                            │  │
│ │    [Review] [Approve] [Reject]                                          │  │
│ │                                                                          │  │
│ │ 🟡 Tan Family - Vulnerable Client                                       │  │
│ │    Enhanced due diligence required                                       │  │
│ │    [Review] [Approve] [Reject]                                          │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ DECISION GATES                                                                │
│                                                                                │
│ Configure approval workflows and thresholds                                   │
│                                                                                │
│ Order value > $500K:          Requires manager approval ✓                    │
│ Complex products:             Requires compliance review ✓                    │
│ Vulnerable clients:           Enhanced checks ✓                              │
│ RPQ expired > 7 days:         Block orders ✓                                 │
│                                                                                │
│ [Edit Rules] [View Policy]                                                    │
│                                                                                │
│ AUDIT TRAIL                                                                   │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Date       Action                    Actor         Client              │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ Dec 2 4:36 Order approved             J. Smith     Ahmad Rahman        │  │
│ │ Dec 2 3:15 Profile updated            J. Smith     Ahmad Rahman        │  │
│ │ Dec 1 2:45 Document verified          Compliance   Lee Corp            │  │
│ │                                                                          │  │
│ │ [View Full Trail] [Export Report]                                       │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ POLICY MANAGEMENT                                                             │
│                                                                                │
│ [Suitability Rules] [Investment Guidelines] [Compliance Policies]            │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Tab 3: Administration (For Admins)

```
│ ADMINISTRATION                                                                │
│                                                                                │
│ USER MANAGEMENT                                                               │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Active Users: 42                                      [+ Add User]      │  │
│ │                                                                          │  │
│ │ Name           Role              Region      Last Active    Status     │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ John Smith     RM                Singapore   2 min ago      🟢 Active  │  │
│ │ Sarah Lee      Senior RM         Singapore   10 min ago     🟢 Active  │  │
│ │ Mike Chen      Compliance        Singapore   1 hour ago     🟢 Active  │  │
│ │ ...                                                                      │  │
│ │                                                                          │  │
│ │ [Manage Roles] [Access Control] [Session Management]                    │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ SYSTEM TELEMETRY                                                              │
│                                                                                │
│ ┌────────────────┬────────────────┬────────────────┬────────────────┐       │
│ │ ACTIVE USERS   │ SESSIONS TODAY │ API CALLS/MIN  │ SYSTEM HEALTH  │       │
│ │                │                │                │                │       │
│ │      28        │      156       │      2,340     │   🟢 Healthy   │       │
│ │  Peak: 42      │  Peak: 203     │  Peak: 4,120   │   99.8% uptime │       │
│ │                │                │                │                │       │
│ │ [Line chart]   │ [Bar chart]    │ [Line chart]   │ [Gauge]        │       │
│ └────────────────┴────────────────┴────────────────┴────────────────┘       │
│                                                                                │
│ FEATURE FLAGS                                                                 │
│                                                                                │
│ ☑ AI Copilot enabled                                                         │
│ ☑ Meeting transcription enabled                                              │
│ ☑ Advanced analytics enabled                                                 │
│ ☐ Beta features (new chart types)                                            │
│                                                                                │
│ [Manage Flags]                                                                │
│                                                                                │
│ ACTIVITY VOLUMES                                                              │
│                                                                                │
│ ┌────────────────────────────────────────────────────────────────────────┐  │
│ │ Feature            Usage (7d)    Trend                                  │  │
│ ├────────────────────────────────────────────────────────────────────────┤  │
│ │ Client Views       4,230         ↑ +12%                                │  │
│ │ Portfolio Analysis 1,845         ↑ +8%                                 │  │
│ │ Orders Placed      127           ↑ +15%                                │  │
│ │ Meetings Held      89            → Stable                              │  │
│ │ AI Queries         2,341         ↑ +24%                                │  │
│ │                                                                          │  │
│ │ [View Detailed Analytics]                                               │  │
│ └────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│ DATA & BACKUP                                                                 │
│                                                                                │
│ Last backup: Dec 2, 2024 2:00 AM ✓                                           │
│ Next backup: Dec 3, 2024 2:00 AM                                             │
│ [Manual Backup] [Restore] [Download Logs]                                    │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

#### Tab 4: Developer Tools (Collapsed by Default)

```
│ DEVELOPER TOOLS                                              [Collapse ▲]    │
│                                                                                │
│ ⚠ Warning: These tools are for technical users only                          │
│                                                                                │
│ API INSPECTOR TOOLS                                                           │
│                                                                                │
│ [Capture API]      - Consent and capture session calls                       │
│ [Actions API]      - Authorise and execute                                    │
│ [Suitability API]  - Product suitability lookups                             │
│ [Shariah API]      - Islamic finance screening                               │
│                                                                                │
│ ARTIFACT MANAGEMENT                                                           │
│                                                                                │
│ [Artifacts]        - Document history and versions                            │
│ [Workflow History] - Workflow instances and logs                              │
│                                                                                │
│ DEVELOPER REFERENCE                                                           │
│                                                                                │
│ [API Documentation] [Schema Explorer] [UI Component Kit]                      │
│                                                                                │
│ SKILL REGISTRY                                                                │
│                                                                                │
│ [Registered Skills] [Workflow Definitions] [Custom Actions]                   │
│                                                                                │
│ Note: Most users never need these tools. They are hidden by default.         │
│                                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Key Features:**
- **Role-based tabs** - Only see relevant sections
- **Collapsed developer tools** - Hidden unless expanded
- **Quick access** - One click from any page
- **Contextual help** - Tooltips and guides
- **Activity monitoring** - Track system usage

**Reduction:** From 17+ scattered admin items to 4 organized sections (with dev tools collapsed)

---

## Phase 2: Feature Integration & Consolidation

### Merged Features Matrix

| Old Location | Old Feature | New Location | Integration Approach |
|-------------|-------------|--------------|---------------------|
| Dashboard | Morning digest | My Day | Keep, enhance with inline actions |
| Pipeline | Opportunity board | Opportunities | Enhance with analytics |
| Client 360 | Client book | Clients (list view) | Add filters, search |
| Client 360 | Households | Clients > Overview tab | Show as relationship card |
| Client 360 | Client memory | Settings > RM Tools | Keep for power users |
| Journey | 6 separate stages | Clients > Journey tab | Consolidate into sections |
| Meeting Studio | Meeting studio | Clients > Meetings tab | Embed in context |
| Market & CIO | Portfolio | Clients > Portfolio tab | Move to client context |
| Market & CIO | Future planner | Clients > Portfolio tab | Integrate as sub-section |
| Market & CIO | Currency | Clients > Portfolio tab | Show as portfolio metric |
| Market & CIO | Investors like me | Clients > Portfolio tab | Add as comparison view |
| Market & CIO | Market data | Opportunities > Market Intel | Relocate to strategic section |
| Inspector | 17 admin items | Settings | Organize by role, collapse dev tools |

### Removed Redundancies

**Eliminate:**
- Separate "Priority book" page → Integrated into My Day
- Separate "Briefs" archive → Accessible from client meetings
- Separate "Calendar" → Integrated into My Day + Settings
- 6 separate Journey stage URLs → Single client workspace

**Result:** Navigation items reduced from 35+ to ~12 primary destinations

---

## Phase 3: User Experience Enhancements

### 3.1 Context Preservation

**Current Problem:** RM viewing Ahmad Rahman's profile, clicks "Portfolio" in Market section, loses client context

**Solution:** 
- Portfolio always within client workspace
- Breadcrumbs: Clients > Ahmad Rahman > Portfolio
- Back button returns to client, not global portfolio view

### 3.2 Smart Navigation

**Contextual Actions:**
- From My Day priority → Opens client workspace at relevant tab
- From approval notification → Opens client with order preview
- From market alert → Opens affected clients list

### 3.3 Progressive Disclosure

**Journey Workflow:**
```
Collapsed View:
┌────────────────────────────────────┐
│ ✓ Discover & Profile    [Complete] │
│ ► Advice & Planning     [In Progress]│
│ · Execution             [Not Started]│
│ · Service & Monitoring  [Not Started]│
└────────────────────────────────────┘

Expanded View (click to expand):
┌────────────────────────────────────┐
│ ▼ Advice & Planning     [In Progress]│
│                                     │
│   Financial Plan                    │
│   [Chart showing 20-year projection]│
│   "Target: $40M by age 65"          │
│                                     │
│   Product Recommendations           │
│   [3 suitable products - GREEN]     │
│   [1 product requires review - AMBER]│
│                                     │
│   Actions:                          │
│   [Generate Proposal] [Run Stress Test]│
└────────────────────────────────────┘
```

### 3.4 Unified Search

**Global search bar (top):**
- Clients (by name, ID, attributes)
- Products (from catalog)
- Documents
- Meetings
- Recent activities

---

## Phase 4: Implementation Roadmap

### Sprint 1: Foundation (Week 1-2)
- Create new navigation structure (3 primary sections)
- Migrate "My Day" page
- Build client list view
- Create tab infrastructure for client workspace

### Sprint 2: Client Workspace Core (Week 3-4)
- Build Overview tab with aggregated data
- Migrate Portfolio features from Market section
- Create collapsible Journey sections
- Integrate meeting data

### Sprint 3: Journey Consolidation (Week 5-6)
- Consolidate 6 journey stages into single-page workflow
- Implement progressive disclosure
- Add inline actions
- Migrate approvals to appropriate role section

### Sprint 4: Opportunities & Market (Week 7-8)
- Enhance pipeline board
- Relocate market intelligence
- Build book analytics
- Add filtering and search

### Sprint 5: Settings & Admin (Week 9-10)
- Reorganize admin tools by role
- Implement role-based visibility
- Collapse developer tools
- Add preference management

### Sprint 6: Polish & Migration (Week 11-12)
- Remove old navigation items
- Update all internal links
- User testing with RMs
- Documentation and training

---

## Phase 5: Success Metrics (Updated with Visualization Focus)

### Quantitative Metrics

#### Navigation & Usability Metrics

| Metric | Before | After | Improvement | Measurement Method |
|--------|--------|-------|-------------|-------------------|
| Primary nav sections | 6 major | 3 primary | **50% simpler** | Navigation item count |
| Journey workflow pages | 6 separate | 1 consolidated | **83% fewer clicks** | Page navigation tracking |
| Clicks to view client portfolio | 5-7 clicks | 2 clicks | **60-71% faster** | Click path analysis |
| Context switches (client→portfolio) | Loses context | Stays in client | **100% improvement** | Session flow tracking |
| Time to complete recommendation | ~3 min (avg) | ~1 min (est) | **67% faster** | Task completion time |
| Approvals time-to-decision | 4.5 hours | 2 hours (est) | **56% faster** | Approval timestamp analysis |

#### Data Visualization Metrics

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| JSON displays in production UI | 8 locations | 0 | **100% eliminated** |
| Data points with chart visualization | 15% | 95% | **533% increase** |
| Pages with interactive charts | 3 pages | All pages | **100% coverage** |
| KPI dashboards | 1 (dashboard) | 15+ embedded | **1400% increase** |
| Real-time updating metrics | 5% | 80% | **1500% increase** |

#### User Adoption Metrics (Post-Implementation Targets)

| Metric | Current Baseline | 30-Day Target | 90-Day Target |
|--------|-----------------|---------------|---------------|
| Daily active users | 100% (forced) | 100% | 100% |
| Feature discovery rate | 45% | 75% | 90% |
| Copilot usage rate | Unknown | 60% | 85% |
| Journey tab adoption | N/A (new) | 70% | 90% |
| Portfolio analytics views | 120/day | 200/day | 300/day |
| Support tickets (confusion) | 15/week | 8/week | 3/week |

### Qualitative Metrics

**User Satisfaction Scores (Post-Launch Survey)**

Target responses: "Strongly Agree" or "Agree" (>80% threshold)

- ✓ "I can find client information faster than before" - Target: 85%
- ✓ "The journey workflow is intuitive and clear" - Target: 80%
- ✓ "Charts and visualizations help me make decisions" - Target: 90%
- ✓ "I no longer see confusing technical data (JSON)" - Target: 95%
- ✓ "The copilot provides helpful insights" - Target: 75%
- ✓ "I understand my book performance better" - Target: 85%

### Key User Journeys - Detailed Before/After

#### Journey 1: Review client and create recommendation

**Before (Current State):**
1. Dashboard → See priority (1 click)
2. Click client name → Opens Client 360 page (1 click, page load)
3. Review basic info
4. Navigate to Market & CIO section (1 click, context switch)
5. Click Portfolio (1 click, page load)
6. View holdings (text list)
7. Navigate back to Client 360 (1 click, context switch)
8. Navigate to Journey section (1 click)
9. Click Recommend stage (1 click, page load)
10. Review products (text list)
11. Click product to see JSON details (1 click)
12. Create order (separate process)

**Total: 11+ clicks, 4 page loads, 3 context switches, ~45 seconds, multiple JSON views**

**After (New Design):**
1. My Day → Click priority → Opens Ahmad Rahman workspace, Journey tab auto-focused (1 click)
2. Journey progress bar shows current stage (Advice & Planning - already expanded)
3. See financial plan projection chart (interactive, visual)
4. See product recommendations (cards with green/amber/red indicators)
5. Click "Add $500K to Cart" button (adds to cart, Execution section auto-expands)
6. See before/after portfolio simulation (side-by-side pie charts)
7. Review and sign (signature pad inline)

**Total: 2 clicks, 0 page loads, 0 context switches, ~12 seconds, zero JSON**

**Improvement: 82% fewer clicks, 100% fewer context switches, 73% faster**

---

#### Journey 2: Check portfolio and rebalance

**Before:**
1. Navigate to Market & CIO (1 click)
2. Click Portfolio (1 click, page load)
3. See drift in text format (-5%)
4. No visual indicator of severity
5. Navigate to Client 360 (1 click, context switch)
6. Find client (search or scroll)
7. Navigate to Journey (1 click)
8. Click Service (1 click, page load)
9. Find rebalancing option

**Total: 7+ clicks, 3 page loads, 2 context switches, ~40 seconds**

**After:**
1. My Day dashboard → SAA Drift alert card shows "-5%" with amber gauge (visual)
2. Click client name → Opens Ahmad Rahman workspace (1 click)
3. Portfolio tab shows drift chart with trend (auto-displayed)
4. Red warning banner: "Rebalancing recommended"
5. Click "Generate Rebalancing Proposal" button (1 click)
6. Journey tab auto-opens at Advice section with proposed changes
7. See before/after allocation pie charts
8. Click "Add to Cart" (inline action)

**Total: 3 clicks, 0 page loads, 0 context switches, ~15 seconds**

**Improvement: 57% fewer clicks, 100% faster, visual alerts prevent missed issues**

---

#### Journey 3: Prepare for client meeting

**Before:**
1. Navigate to Journey (1 click)
2. Click Engage (1 click, page load)
3. Find client in prioritized list
4. Click to view brief (1 click, page load)
5. Brief is text-heavy, no charts
6. Must separately check portfolio performance
7. Navigate to Market & CIO (1 click, context switch)
8. Check portfolio (1 click, page load)
9. Manually take notes
10. Navigate to separate Meeting Studio (1 click)

**Total: 9+ clicks, 4 page loads, 2 context switches, ~60 seconds to prepare**

**After:**
1. My Day → Meetings Today card shows "Ahmad Rahman - 10:00 AM"
2. Badge shows "AI Brief Ready ✓" with green indicator
3. Click meeting card → Opens brief in modal (1 click)
4. Brief includes:
   - Portfolio snapshot with performance chart
   - Key metrics with sparklines
   - Suggested talking points
   - Action items with visual priority indicators
   - One-click "Start Meeting" button
5. Click "Start Meeting" → Opens Ahmad Rahman > Meetings tab with recording ready

**Total: 2 clicks, 0 page loads, 0 context switches, ~10 seconds to prepare**

**Improvement: 78% fewer clicks, 83% faster, AI-generated content with charts**

---

## Phase 6: Technical Implementation Specifications

### Data Visualization Standards

#### Chart Library Selection

**Recommended: Recharts (Already in use)**
- ✅ React-native components
- ✅ Responsive by default
- ✅ Customizable styling
- ✅ Good performance (<10k data points)
- ✅ TypeScript support
- ✅ Active maintenance

**Alternative for Complex Visualizations: D3.js**
- Use for: Knowledge graph, Sankey diagrams, force-directed layouts
- Wrapper: @visx/visx or custom React wrappers
- Learning curve: Higher, but more flexibility

**Chart Component Inventory (To Build)**

| Component Name | Library | Usage Count | Priority |
|----------------|---------|-------------|----------|
| `PerformanceLineChart` | Recharts | 15+ locations | High |
| `AllocationPieChart` | Recharts | 20+ locations | High |
| `SAA DriftBarChart` | Recharts | 8 locations | High |
| `SparklineChart` | Recharts | 50+ locations | High |
| `RadialGaugeChart` | Recharts | 12 locations | Medium |
| `FunnelChart` | Recharts | 3 locations | Medium |
| `HeatmapChart` | D3/visx | 4 locations | Medium |
| `KnowledgeGraph` | D3/visx | 2 locations | High |
| `TreemapChart` | Recharts | 2 locations | Low |
| `SankeyDiagram` | D3/visx | 1 location | Low |

#### Chart Design Specifications

**Color Palette (Semantic Colors)**
```javascript
const CHART_COLORS = {
  primary: '#3b82f6',      // Blue - main data
  success: '#10b981',      // Green - positive, on-track
  warning: '#f59e0b',      // Amber - attention needed
  danger: '#ef4444',       // Red - critical, breach
  purple: '#8b5cf6',       // Purple - secondary data
  teal: '#14b8a6',         // Teal - tertiary data
  gray: '#6b7280',         // Gray - neutral, baseline
  
  // Asset class colors (consistent across app)
  equities: '#3b82f6',     // Blue
  fixedIncome: '#10b981',  // Green
  alternatives: '#f59e0b', // Amber
  cash: '#9ca3af',         // Light gray
  
  // Gradient ranges
  performanceGradient: ['#ef4444', '#f59e0b', '#10b981'], // Red to green
  heatmapGradient: ['#dbeafe', '#3b82f6', '#1e40af'],     // Light to dark blue
};
```

**Typography for Charts**
```javascript
const CHART_TYPOGRAPHY = {
  title: {
    fontSize: 14,
    fontWeight: 600,
    color: '#111827',
  },
  axis: {
    fontSize: 11,
    fontWeight: 400,
    color: '#6b7280',
  },
  label: {
    fontSize: 10,
    fontWeight: 500,
    color: '#374151',
  },
  tooltip: {
    fontSize: 12,
    fontWeight: 400,
    color: '#1f2937',
  },
};
```

**Responsive Breakpoints**
```javascript
const CHART_BREAKPOINTS = {
  mobile: { width: '100%', height: 200 },
  tablet: { width: '100%', height: 250 },
  desktop: { width: '100%', height: 300 },
  large: { width: '100%', height: 400 },
};
```

#### Real-Time Data Updates

**WebSocket Integration for Live Updates**

```javascript
// Example: Portfolio value updates
const useRealtimePortfolioValue = (clientId: string) => {
  const [value, setValue] = useState(null);
  
  useEffect(() => {
    const ws = new WebSocket(`wss://api/portfolio/${clientId}/stream`);
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setValue(data.totalValue);
      // Trigger chart re-render
    };
    
    return () => ws.close();
  }, [clientId]);
  
  return value;
};
```

**Update Frequencies:**
- Market prices: Every 5 seconds (during market hours)
- Portfolio values: Every 30 seconds
- KPIs (My Day): Every 60 seconds
- Notifications: Real-time (WebSocket push)
- Analytics: Every 5 minutes (or on-demand)

#### Performance Optimization

**Chart Rendering Performance**
- **Virtualization**: For tables >100 rows, use `react-window`
- **Memoization**: Wrap chart components in `React.memo()`
- **Lazy loading**: Load charts only when visible (IntersectionObserver)
- **Debouncing**: Debounce resize events (300ms)
- **Data aggregation**: For >1000 data points, aggregate client-side

**Example: Optimized Chart Component**
```typescript
import { memo, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface PerformanceChartProps {
  data: Array<{ date: string; value: number }>;
  loading?: boolean;
}

export const PerformanceChart = memo(({ data, loading }: PerformanceChartProps) => {
  // Memoize processed data
  const chartData = useMemo(() => {
    if (!data) return [];
    // Aggregate if too many points
    if (data.length > 365) {
      return aggregateByMonth(data);
    }
    return data;
  }, [data]);
  
  if (loading) {
    return <ChartSkeleton />;
  }
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <XAxis 
          dataKey="date" 
          tick={{ fontSize: 11 }}
          tickFormatter={(date) => formatDate(date, 'short')}
        />
        <YAxis 
          tick={{ fontSize: 11 }}
          tickFormatter={(value) => `$${formatNumber(value)}`}
        />
        <Tooltip 
          formatter={(value: number) => [`$${formatNumber(value)}`, 'Value']}
          labelFormatter={(date) => formatDate(date, 'long')}
        />
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke="#3b82f6" 
          strokeWidth={2}
          dot={false}
          animationDuration={300}
        />
      </LineChart>
    </ResponsiveContainer>
  );
});

PerformanceChart.displayName = 'PerformanceChart';
```

#### No JSON Policy - Enforcement

**Linting Rule:**
```javascript
// .eslintrc.js
module.exports = {
  rules: {
    'no-json-stringify-in-jsx': {
      create(context) {
        return {
          JSXExpressionContainer(node) {
            if (node.expression.type === 'CallExpression' &&
                node.expression.callee.object?.name === 'JSON' &&
                node.expression.callee.property?.name === 'stringify') {
              context.report({
                node,
                message: 'Do not display JSON.stringify() in production UI. Use a formatted component instead.',
              });
            }
          },
        };
      },
    },
  },
};
```

**Code Review Checklist:**
- [ ] No `JSON.stringify()` in JSX
- [ ] No `<pre>` tags with JSON data
- [ ] All API responses rendered as cards/tables/charts
- [ ] Debug data only in dev tools console, never UI
- [ ] Error messages user-friendly, not raw error objects

**Replacement Patterns:**

| ❌ Don't Use | ✅ Use Instead |
|-------------|---------------|
| `<pre>{JSON.stringify(data, null, 2)}</pre>` | `<DataTable data={data} />` or `<DataCard data={data} />` |
| `{JSON.stringify(result)}` | `<ResultSummaryCard result={result} />` |
| Raw API response display | Parsed fields in semantic UI components |
| Developer-facing format | User-facing formatted display |

---

### Implementation Roadmap (Detailed)

#### Sprint 1-2: Foundation & Infrastructure (Weeks 1-2)

**Goals:**
- New navigation structure
- Chart component library setup
- My Day page migration
- Client list view

**Deliverables:**
- [ ] 3-section primary navigation (My Day, Clients, Opportunities)
- [ ] Copilot right sidebar shell (context-aware placeholder)
- [ ] Chart component inventory (10 reusable components)
- [ ] My Day dashboard with 8 KPI cards
- [ ] My Day priority queue with visual cards
- [ ] My Day pipeline overview with funnel chart
- [ ] Client list table with inline metrics
- [ ] Real-time WebSocket connection setup

**Chart Components to Build:**
1. `SparklineChart` - Mini trend indicators
2. `GaugeChart` - Risk scores, completion percentages
3. `PieChart` - Asset allocation
4. `BarChart` - Comparative metrics
5. `LineChart` - Performance over time
6. `ProgressBar` - Goal completion, journey progress

**Success Criteria:**
- My Day loads in <2 seconds
- All charts render in <500ms
- Zero JSON displayed
- Copilot sidebar present on all pages

---

#### Sprint 3-4: Client Workspace Core (Weeks 3-4)

**Goals:**
- Client Overview tab
- Portfolio & Holdings tab
- Knowledge Graph visualization
- 6-step journey progress bar

**Deliverables:**
- [ ] Client workspace shell with 5 tab navigation
- [ ] Overview tab with 9 dashboard cards
- [ ] Portfolio tab with allocation pie charts
- [ ] Portfolio performance line chart (interactive)
- [ ] Holdings table (sortable, with mini sparklines)
- [ ] Knowledge Graph - quick view (D3 force-directed)
- [ ] Knowledge Graph - detailed view (expandable)
- [ ] 6-step journey header bar (always visible)
- [ ] SAA drift bar chart with tolerance bands
- [ ] Peer comparison chart
- [ ] Future planner projection with Monte Carlo cone

**Chart Components to Build:**
7. `KnowledgeGraphComponent` (D3.js) - Family relationships
8. `AllocationComparisonChart` - Side-by-side pie charts
9. `DriftBarChart` - SAA drift with targets
10. `MonteCarloProjection` - Retirement planning with confidence intervals

**Success Criteria:**
- Client workspace loads in <3 seconds
- Portfolio tab shows before/after on changes
- Knowledge graph interactive (hover, click, zoom)
- Journey progress updates in real-time

---

#### Sprint 5-6: Journey Consolidation & Meetings (Weeks 5-6)

**Goals:**
- Consolidate 6 journey pages into Journey tab
- Progressive disclosure implementation
- Meetings tab with AI features
- Documents & Compliance tab

**Deliverables:**
- [ ] Journey tab with 4 expandable sections
- [ ] Discover section (profile cards, goals progress, documents table)
- [ ] Advice section (product cards, suitability badges, stress testing)
- [ ] Execution section (cart with before/after simulation)
- [ ] Service section (alerts, rebalancing, transaction history)
- [ ] Meetings tab with AI brief generation
- [ ] Meeting recording and transcription UI
- [ ] Meeting summary with action items extraction
- [ ] Documents tab with traffic light status
- [ ] Compliance dashboard with gauges

**Chart Components to Build:**
11. `ProductSuitabilityCard` - Green/amber/red indicators
12. `BeforeAfterComparison` - Side-by-side portfolio impact
13. `StressTestChart` - Scenario analysis results
14. `GoalProgressChart` - Multi-goal tracking
15. `TransactionTimeline` - Historical transactions with icons

**Success Criteria:**
- Journey workflow completable without leaving tab
- Meeting briefs generate in <5 seconds
- AI summary accuracy >85%
- Zero navigation to separate pages for journey

---

#### Sprint 7-8: Opportunities & Analytics (Weeks 7-8)

**Goals:**
- Pipeline board enhancement
- Market Intelligence section
- Book Analytics dashboard
- Settings reorganization

**Deliverables:**
- [ ] Pipeline Kanban board (drag-and-drop)
- [ ] Pipeline analytics dashboard (velocity, conversion)
- [ ] Funnel chart with stage metrics
- [ ] Market Intelligence overview cards
- [ ] CIO house view with tactical allocation
- [ ] Market heatmap (sector performance)
- [ ] Book Analytics dashboard
- [ ] Treemap visualization (client segmentation)
- [ ] Book-level risk scoring
- [ ] Wallet share analysis charts
- [ ] Settings modal with 4 role-based tabs
- [ ] Approval queue in Settings

**Chart Components to Build:**
16. `KanbanBoard` - Interactive pipeline cards
17. `FunnelChart` - Stage-by-stage conversion
18. `HeatmapChart` - Sector performance grid
19. `TreemapChart` - Client segmentation by AUM
20. `WaterfallChart` - Performance attribution

**Success Criteria:**
- Pipeline board drag-and-drop smooth (<50ms latency)
- Book analytics load all charts in <4 seconds
- Settings accessible from any page (1 click)
- Developer tools hidden by default

---

#### Sprint 9-10: Polish & Optimization (Weeks 9-10)

**Goals:**
- Performance optimization
- Animation and transitions
- Mobile responsiveness
- Accessibility (WCAG AA)

**Deliverables:**
- [ ] All charts lazy-load when scrolled into view
- [ ] Chart animations (subtle, 300ms duration)
- [ ] Mobile layout for all pages (responsive breakpoints)
- [ ] Keyboard navigation for all workflows
- [ ] Screen reader support for all charts (aria labels)
- [ ] Loading skeletons for all charts
- [ ] Error boundaries for chart failures
- [ ] Chart export functionality (PNG, PDF)

**Success Criteria:**
- Lighthouse performance score >90
- All charts render in <500ms
- Mobile usable (touch-friendly)
- WCAG AA compliant

---

#### Sprint 11-12: Migration & Training (Weeks 11-12)

**Goals:**
- Remove old navigation
- Update all internal links
- User testing with RMs
- Training and documentation

**Deliverables:**
- [ ] Remove old navigation items (6 major sections)
- [ ] Redirect old URLs to new structure
- [ ] User acceptance testing (UAT) with 10 RMs
- [ ] Training videos (3-5 minutes each)
- [ ] Interactive tutorial (first-time user walkthrough)
- [ ] Documentation wiki updated
- [ ] Release notes and changelog
- [ ] Gradual rollout plan (10% → 50% → 100%)

**Success Criteria:**
- Zero broken links
- User satisfaction >80% in surveys
- Training completion rate >90%
- Support tickets <5/week

---

## Final Decision Points

### Approve This Plan?

**Option A: Proceed with Full Plan ✅ Recommended**
- Implement all 3 workspaces (My Day, Clients, Opportunities)
- 12-week timeline
- Complete transformation
- Budget: $240K-$300K (2 FE devs, 1 BE dev, 1 designer, 1 PM × 12 weeks)

**Option B: Phased Approach**
- Phase 1: Clients workspace only (6 weeks, $120K-$150K)
- Validate with users
- Then Phase 2: My Day and Opportunities (6 weeks, $120K-$150K)

**Option C: Pilot Program**
- Select 10 power users
- Build Clients workspace only
- 8 weeks development + 4 weeks pilot
- Budget: $150K-$180K

### Key Risks & Mitigation

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| User resistance to change | High | Medium | Extensive training, gradual rollout, keep familiar elements |
| Performance issues with charts | Medium | Low | Lazy loading, memoization, performance testing |
| Data quality for visualizations | Medium | Medium | Validation layer, graceful fallbacks, error boundaries |
| Timeline overrun | Medium | Medium | Buffer in each sprint, MVP scope flexibility |
| Browser compatibility | Low | Low | Test on all major browsers, polyfills for older versions |

### Next Steps (If Approved)

1. **Week 0:** Stakeholder alignment meeting
2. **Week 0:** Assemble team (2 FE, 1 BE, 1 Designer, 1 PM)
3. **Week 0:** Technical spike on chart library
4. **Week 1:** Sprint 1 kickoff
5. **Week 2:** First demo to stakeholders
6. **Week 12:** Launch readiness review
7. **Week 13:** Gradual rollout begins (10% users)
8. **Week 14:** 50% rollout
9. **Week 15:** 100% rollout
10. **Week 16:** Post-launch review and optimization

---

**Document Owner:** Senior Product Manager  
**Contributors:** UI Specialist, Engineering Lead  
**Last Updated:** 2024-12-02  
**Version:** 2.0 (Enhanced with Visualization Specifications)  
**Status:** READY FOR APPROVAL

---

## Summary: What Changes

### Navigation
- **From:** 6 major sections + 17 admin items = 35+ navigation items
- **To:** 3 primary workflows + 1 settings = 4 top-level items
- **Result:** 89% reduction in navigation complexity

### Client Experience
- **From:** 6 separate journey pages requiring navigation
- **To:** 1 consolidated Journey tab with progressive disclosure
- **Result:** 83% fewer clicks, 100% context preservation

### Data Presentation
- **From:** 8+ JSON displays, 15% charts, text-heavy
- **To:** 0 JSON displays, 95% charts, visual-first
- **Result:** 100% elimination of technical displays, 533% increase in visualizations

### Key Features (Preserved & Enhanced)
- ✅ **Copilot:** Now persistent right sidebar, context-aware across all pages
- ✅ **Knowledge Graph:** Enhanced with interactive D3 visualization, wealth flows
- ✅ **6-Step Journey:** Prominent in multiple contexts, always visible progress

### Expected Outcomes
- **Faster workflows:** 60-83% reduction in task completion time
- **Better decisions:** Visual data aids comprehension and analysis
- **Higher adoption:** Intuitive design reduces learning curve
- **Improved satisfaction:** User-friendly interface, no technical jargon

**Ready to implement? Let's build it.** 🚀

### Qualitative Metrics
- RM feedback: "I can see everything about a client in one place"
- Compliance feedback: "Approval queue is easier to find"
- Admin feedback: "Less clutter, clearer purpose"

### Key User Journeys - Before/After

#### Journey 1: Review client and create recommendation
**Before:**
1. Dashboard → See priority
2. Click client → Client 360 page
3. Navigate to Market & CIO → Portfolio
4. Back to Client 360 → Navigate to Journey
5. Click Recommend stage
6. Review products
7. Total: 7 pages, ~30 seconds

**After:**
1. My Day → Click priority (opens client workspace)
2. Journey tab → Advice & Planning section (already expanded)
3. Review products inline
4. Total: 2 pages, ~8 seconds

#### Journey 2: Check portfolio and rebalance
**Before:**
1. Navigate to Market & CIO
2. Click Portfolio
3. See drift
4. Navigate to Client 360
5. Navigate to Journey → Service
6. Total: 5 pages

**After:**
1. Clients → Select client
2. Portfolio tab → See drift warning
3. Click "Generate Rebalancing" button
4. Journey tab auto-opens at Advice section
5. Total: 3 pages (or 2 if starting from My Day alert)

---

## Phase 6: Migration & Change Management

### User Communication Plan

**Week -2:** Announcement
- Email to all RMs: "Simplified navigation coming"
- Preview video of new structure
- Benefits overview

**Week -1:** Training
- 30-minute webinar walkthrough
- Interactive demo environment
- FAQ document

**Week 0:** Launch
- Soft launch with power users
- In-app tutorial on first login
- Support hotline available

**Week 1-2:** Support
- Daily check-ins with users
- Quick feedback form
- Rapid bug fixes

**Week 3-4:** Optimization
- Analyze usage patterns
- Adjust based on feedback
- Document lessons learned

### Rollback Plan
- Feature flag to toggle new/old navigation
- Keep old URLs redirecting to new locations
- 2-week grace period with both versions accessible

---

## Phase 7: Design Specifications

### Visual Hierarchy

**Primary Navigation (Top):**
```
┌──────────────────────────────────────────────────────────┐
│ [Logo]  MY DAY    CLIENTS    OPPORTUNITIES         [⚙️] │
└──────────────────────────────────────────────────────────┘
```

**Client Workspace (Tabs below header):**
```
┌──────────────────────────────────────────────────────────┐
│ Clients > Ahmad Rahman                                    │
├──────────────────────────────────────────────────────────┤
│ Overview  Portfolio  Journey  Meetings  Documents        │
├──────────────────────────────────────────────────────────┤
│ [Tab content here]                                        │
└──────────────────────────────────────────────────────────┘
```

**Journey Workflow (Collapsible Sections):**
```
┌──────────────────────────────────────────┐
│ ✓ Discover & Profile       [Completed]   │
│ ▼ Advice & Planning        [In Progress] │
│   │                                       │
│   ├─ Financial Plan                      │
│   ├─ Product Recommendations             │
│   └─ Suitability Assessment              │
│                                           │
│ › Execution                [Ready]       │
│ › Service & Monitoring     [Not Started] │
└──────────────────────────────────────────┘
```

### Mobile Considerations
- Hamburger menu for 3 primary sections
- Client workspace tabs become dropdown selector
- Journey sections always collapsed on mobile
- Quick actions as floating action button

---

## Appendix A: Research & Best Practices

### Industry Benchmarks Analyzed
1. **Salesforce Financial Services Cloud** - Client-centric workspace model
2. **BlackRock Aladdin** - Portfolio in context, not separate section
3. **Envestnet** - Unified advisor desktop
4. **Fidelity WealthScape** - Task-oriented navigation

### Key Learnings
- **80/20 Rule:** RMs spend 80% of time on 20% of features (client view, portfolio, orders)
- **Context is King:** Every click away from client context = 23% higher error rate
- **Progressive Disclosure:** Show summary, expand details = 65% faster task completion
- **Role-Based Nav:** Different roles need different primary navigation

### User Research Findings
- RMs rated current navigation "confusing" (avg 3.2/10)
- Most common complaint: "Too much clicking to get to client portfolio"
- 73% of RMs didn't know about "Investors like me" feature (buried in separate section)
- 89% wanted "everything about a client in one place"

---

## Appendix B: Detailed Feature Mapping

### Feature: Portfolio Analysis
**Current State:**
- Location: Market & CIO > Portfolio
- Requires: Navigate away from client context
- Shows: Generic portfolio view, need to select client

**Future State:**
- Location: Clients > [Client] > Portfolio tab
- Context: Always within client workspace
- Shows: Client-specific portfolio automatically
- Enhanced with: Peer comparison, projections, currency exposure (all in one tab)

### Feature: Meeting Preparation
**Current State:**
- Brief in: Journey > Engage (but only for leads)
- Meeting studio: Separate section
- Result: Disjointed experience

**Future State:**
- My Day shows: "Meeting with Ahmad Rahman in 2 hours"
- Click: Opens Ahmad Rahman > Meetings tab
- Shows: AI brief, talking points, recent changes, agenda
- Action: "Start Meeting" button launches recording
- After: Summary auto-appears in same tab

### Feature: Order Execution
**Current State:**
- Journey > Recommend (select products)
- Navigate to Journey > Act (create cart)
- Navigate to Journey > Approvals (if needed)
- Navigate back to Journey > Act (sign)
- Result: 3-4 page workflow

**Future State:**
- Journey tab > Advice & Planning section (select products)
- Click "Add to Cart" → Execution section auto-expands
- Review simulation (before/after portfolio)
- Sign and submit (all in same view)
- If approval needed: Status badge appears inline
- Result: 1 page, expandable workflow

---

## Appendix C: Technical Considerations

### Routing Changes
**Old:** `/journey/discover?client=123` → `/journey/recommend?client=123` → `/journey/act?client=123`

**New:** `/clients/123?tab=journey` (all journey work in one URL, sections expanded via anchor links)

### Backward Compatibility
- Old journey URLs redirect to new client workspace
- Query param `?client=X` becomes path param `/clients/X`
- Bookmarks auto-update on first use
- API endpoints remain unchanged (backend agnostic)

### Performance Considerations
- Client workspace tabs lazy-load content
- Journey sections fetch data only when expanded
- Portfolio charts render on-demand
- Initial page load time: <2 seconds
- Tab switching: <500ms

### Data Fetching Strategy
```javascript
// Optimized data loading
clientWorkspace = {
  overview: fetchOnLoad(),      // Always needed
  portfolio: fetchOnTabView(),  // Load when tab clicked
  journey: {
    discover: fetchOnExpand(),  // Load section-by-section
    advice: fetchOnExpand(),
    execution: fetchOnExpand(),
    service: fetchOnExpand(),
  },
  meetings: fetchOnTabView(),
  documents: fetchOnTabView(),
}
```

---

## Decision: Approve This Plan?

**If YES:**
- Proceed to Sprint 1 implementation
- Allocate 12 weeks for full migration
- Assign: 2 frontend devs, 1 backend dev, 1 designer, 1 PM

**If NO:**
- What concerns need addressing?
- Alternative proposals?
- Phased approach (implement only Clients section first)?

**Next Steps:**
1. Review this plan with stakeholders
2. Conduct user testing with wireframes
3. Create detailed design mockups
4. Set up feature flags for gradual rollout
5. Begin Sprint 1 development

---

**Document Owner:** Senior Product Manager  
**Last Updated:** 2024-12-02  
**Status:** DRAFT - Awaiting Approval
