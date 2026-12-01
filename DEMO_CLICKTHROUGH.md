# Wealth Workbench Demo Clickthrough Guide

**Duration:** 15 minutes  
**Setup:** `./start.sh` running, browser open to `http://localhost:3000`

---

## ✅ Pre-Demo Checklist

- [ ] Run `./start.sh` - verify both services running
- [ ] Open browser to `http://localhost:3000`
- [ ] Clear browser console (F12 → Console → Clear)
- [ ] Set zoom to 100%
- [ ] Close other apps/tabs for performance

---

## 🎯 Step-by-Step Clickthrough

### STEP 1: Dashboard Overview (1 min)
**URL:** `http://localhost:3000/dashboard`

**SAY:** "This is the RM's command center - everything at a glance."

**POINT OUT:**
- Main navigation menu (left sidebar or top)
- Key metrics tiles (if present): Total AUM, # of clients, portfolio performance
- Recent activities or alerts

**CLICK:** Nothing yet, just orient the audience

---

### STEP 2: Client Book (3 min)
**URL:** `http://localhost:3000/clients`

**SAY:** "Let's start with the client book - the foundation of wealth management."

#### 2a. Client List View
**LOOK AT:**
- Table/grid of clients with columns: Name, AUM, Risk Profile, Last Contact
- Demo clients visible (Abdullah Al-Rashid, Sarah Chen, etc.)

**SAY:** "These are fixture demo clients - each with complete portfolios and history."

**POINT TO:**
- Search bar (if present): "Filter by name, AUM, risk profile"
- Sort options: "Sort by AUM, last contact date, priority"

#### 2b. Client Detail Page
**CLICK:** On **"Abdullah Al-Rashid"** (or first high-AUM client in list)

**NEW URL:** `http://localhost:3000/clients/[client-id]`

**SAY:** "Here's the 360° client view - everything an RM needs in one screen."

**SCROLL & POINT OUT:**
1. **Client header**
   - Name, age, risk profile badge
   - Total AUM (e.g., $2.5M)
   - Contact info

2. **Portfolio summary section**
   - Asset allocation chart (pie/donut chart)
   - Equities, Bonds, Cash percentages
   - Total return/performance metrics

3. **Holdings tab** (if visible)
   **CLICK:** "Holdings" or "Portfolio" tab
   - Table of positions: Symbol, Quantity, Market Value, Gain/Loss
   - **SAY:** "Real-time valuations if market data APIs are connected"

4. **Recent interactions** (if section exists)
   - Meeting notes, calls, emails
   - **SAY:** "Full interaction history - no need to check CRM separately"

5. **Family relationships** (if DEC-06 enabled)
   - Spouse, children, related entities
   - **SAY:** "See the full family network for holistic planning"

**KEY MESSAGE:** "In 30 seconds, full client context - no switching systems."

---

### STEP 3: AI Client Briefs (3 min)
**NAVIGATE TO:** `http://localhost:3000/briefs`

**SAY:** "Now imagine you have 10 meetings today. How do you prepare? Watch this."

#### 3a. Brief List
**LOOK AT:**
- List/grid of generated briefs
- Client names, generation dates, status badges

**SAY:** "These are AI-generated meeting briefs - personalized for each client."

#### 3b. Open a Brief
**CLICK:** On any brief in the list

**NEW URL:** `http://localhost:3000/briefs/[brief-id]` or detail panel opens

**SCROLL THROUGH & POINT OUT:**

1. **Executive Summary section**
   - 2-3 bullet points of key facts
   - **READ ONE ALOUD:** e.g., "Portfolio up 8% YTD, concentrated in tech stocks"

2. **Portfolio Overview**
   - Current allocation vs. target
   - Major holdings listed
   - **SAY:** "AI pulls this from live portfolio data"

3. **Market Context**
   - Relevant news items
   - Sector performance affecting this client
   - **SAY:** "Personalized market intel - not generic newsletters"

4. **Recommended Actions**
   - Suggested talking points
   - Rebalancing opportunities
   - **SAY:** "Actionable next steps, not just data dumps"

5. **Compliance Notes** (if present)
   - Risk profile alignment
   - Suitability checks
   - **SAY:** "Compliance built-in - never miss a flag"

**SAY:** "This brief took 3 seconds to generate. Manually? 30 minutes."

**KEY MESSAGE:** "Walk into every meeting fully prepared, automatically."

---

### STEP 4: Client Journey (2 min)
**NAVIGATE TO:** `http://localhost:3000/journey`

**SAY:** "Wealth management isn't just portfolios - it's life events."

#### 4a. Journey List
**LOOK AT:**
- Active journeys: Retirement Planning, Education Funding, Estate Planning
- Status indicators: In Progress, Planning, Completed

**SAY:** "These are structured workflows for major life goals."

#### 4b. Journey Detail
**CLICK:** On **"Retirement Planning"** journey (or first item)

**NEW URL:** `http://localhost:3000/journey/[journey-id]`

**SCROLL & POINT OUT:**

1. **Journey header**
   - Journey type, client name, target date
   - Overall progress bar

2. **Stages/Milestones**
   - Discovery → Analysis → Planning → Execution → Monitoring
   - Checkmarks for completed stages
   - **SAY:** "Track progress through multi-year goals"

3. **Linked products/recommendations** (if visible)
   - Suggested investment vehicles
   - Target allocations
   - **SAY:** "Move from goals to concrete action plans"

4. **Documents/Notes** (if section exists)
   - Risk questionnaires, IPS documents
   - Meeting notes tied to this journey

**KEY MESSAGE:** "Move beyond transactions to true financial planning."

---

### STEP 5: Investors Like Me (1 min)
**NAVIGATE TO:** `http://localhost:3000/journey/investors-like-me`

**SAY:** "Here's something powerful - peer comparison for cross-selling."

**INTERACT:**

1. **Look at the form/filters:**
   - Target AUM range
   - Risk profile selector
   - Age/life stage filters

2. **Click:** "Find Similar Clients" or "Search" button (if present)

3. **Results shown:**
   - List of clients with similar profiles
   - Their portfolios and product holdings
   - **SAY:** "Client A has portfolio X. Find other clients like A who don't have X yet."

**SAY:** "RMs can spot cross-sell opportunities: 'Clients like you often invest in...'"

**KEY MESSAGE:** "Data-driven client segmentation for personalized advice."

---

### STEP 6: Market Data (2 min)
**NAVIGATE TO:** `http://localhost:3000/market`

**SAY:** "RMs need market awareness without being glued to Bloomberg."

#### 6a. Market Quotes
**LOOK AT:**
- Table of quotes: Symbol, Price, Change %, Volume, Time
- Major indices: ^GSPC (S&P 500), ^HSI (Hang Seng), ^STI (Straits Times)
- Individual stocks: AAPL, HSBC, 0700.HK

**SAY:** "Real-time quotes via Alpha Vantage API."

**POINT OUT:**
- Green/red colors for gains/losses
- Last update timestamp
- **IF NO DATA:** "Demo mode - requires API key for live data"

#### 6b. Market News Feed
**SCROLL DOWN** to news section

**LOOK AT:**
- News headlines with timestamps
- Source tags: Newsfilter, Yahoo Finance
- Relevance indicators (by symbol/sector)

**CLICK:** On a news headline

**ACTION:**
- Article preview or full text opens
- **SAY:** "Filtered, relevant news - not generic firehose"

**KEY MESSAGE:** "Market intelligence tailored to your book's holdings."

---

### STEP 7: Shariah Screening (2 min)
**NAVIGATE TO:** `http://localhost:3000/shariah`

**SAY:** "For Islamic finance clients, compliance is critical and complex."

#### 7a. Screening Interface
**LOOK AT:**
- Instrument search box
- Screening criteria display

**TYPE:** "AAPL" (or "HSBC") in the search box

**CLICK:** "Screen" or "Check Compliance" button

#### 7b. Screening Results
**RESULTS DISPLAYED:**

1. **Compliance verdict badge**
   - Green: Shariah Compliant
   - Red: Non-Compliant
   - Yellow: Doubtful
   - **SAY:** "Instant verdict - no manual research needed"

2. **Business activity screen**
   - Alcohol: ✓ Pass
   - Gambling: ✓ Pass
   - Pork products: ✓ Pass
   - Conventional finance: ✗ Fail (if HSBC) or ✓ Pass (if AAPL)

3. **Financial ratios**
   - Debt/Total Assets: XX% (threshold 33%)
   - Interest income/Revenue: XX% (threshold 5%)
   - **SAY:** "AAOIFI standards applied automatically"

4. **Data source citation** (if present)
   - Last updated date
   - Screening standard used

**SAY:** "Screen individual instruments or entire portfolios in bulk."

**KEY MESSAGE:** "Never miss a Shariah compliance breach - automated, accurate, audit-ready."

---

### STEP 8: Family Relationships (2 min)
**NAVIGATE TO:** `http://localhost:3000/relationships`

**SAY:** "High-net-worth clients invest as families, not individuals."

#### 8a. Relationship View
**LOOK AT:**
- Visual graph/network diagram (if DEC-06 enabled)
- OR table view of family relationships

**FIND:** A client with family members (e.g., Abdullah Al-Rashid family)

**CLICK:** On the family group or primary client

#### 8b. Family Detail
**POINT OUT:**

1. **Family tree visualization**
   - Primary client at center
   - Spouse, children, parents connected by lines
   - Trust entities, companies (if present)
   - **SAY:** "Visual map of the family wealth network"

2. **Aggregated metrics**
   - Total family AUM across all accounts
   - Combined risk profile
   - **SAY:** "Household-level reporting for consolidated view"

3. **Individual member cards** (if present)
   - Each family member's portfolio summary
   - Click through to individual details

**SAY:** "Essential for estate planning, wealth transfer, succession."

**KEY MESSAGE:** "Manage family wealth holistically - critical for UHNW clients."

---

### STEP 9: Admin & System Health (2 min)
**NAVIGATE TO:** `http://localhost:3000/admin`

**SAY:** "Behind the scenes - operations and compliance need visibility."

#### 9a. System Health Dashboard
**LOOK AT:**

1. **Data provider status table**
   - Alpha Vantage: 🟢 CONFIGURED or 🔴 UNCONFIGURED
   - Newsfilter: 🟢 CONFIGURED or 🔴 UNCONFIGURED
   - LLM (OpenAI): 🟢 CONFIGURED or 🔴 UNCONFIGURED
   - **SAY:** "Real-time monitoring of all integrations"

2. **Database health**
   - Schema version: j0urn3y0001 (should match EXPECTED_SCHEMA_HEAD)
   - Connection status
   - **SAY:** "Ensure migrations are applied before going live"

3. **Feature flags** (if section present)
   - DEC-06 (Family): Enabled/Disabled toggle
   - DEC-07 (Household): Enabled/Disabled toggle
   - Neo4j graph: Enabled/Disabled
   - **SAY:** "Toggle features without code deployments"

#### 9b. Audit & Configuration Tabs (if present)
**CLICK:** "Audit Log" or "Events" tab (if visible)

**SHOW:**
- Recent system events: "Brief generated", "Client viewed", "Portfolio updated"
- User, timestamp, action details
- **SAY:** "Full audit trail for regulatory compliance"

**KEY MESSAGE:** "Operations has full observability - no black boxes."

---

### STEP 10: Workflow Actions (1 min)
**NAVIGATE TO:** `http://localhost:3000/actions`

**SAY:** "Modern wealth management runs on workflows, not just data."

**LOOK AT:**
- Action queue/task list
- Pending items: "Call Mrs. Chen - portfolio review", "Review risk limit breach - Abdullah"

**POINT OUT:**
1. **Priority indicators**
   - High/Medium/Low priority badges
   - Due dates

2. **Action types**
   - Follow-up calls
   - Document requests
   - Compliance reviews
   - **SAY:** "Auto-triggered based on events: market moves, client birthdays, rebalancing thresholds"

3. **Workflow status** (if visible)
   - To Do → In Progress → Completed
   - Assigned RM

**SAY:** "Never miss a client touchpoint - proactive, not reactive."

**KEY MESSAGE:** "Automated workflows keep RMs ahead of client needs."

---

### STEP 11: API Documentation (Optional - Technical Audiences Only)
**NAVIGATE TO:** `http://localhost:8000/api/docs`

**SAY:** "For the technical folks - here's what's under the hood."

**SHOW:**
1. **FastAPI interactive docs (Swagger UI)**
   - Auto-generated from code
   - Live API testing interface

2. **Expand an endpoint** - e.g., "GET /api/v1/clients"
   **CLICK:** "Try it out" button
   **CLICK:** "Execute"
   - **SHOW:** Live JSON response with client data
   - **SAY:** "RESTful API - integrate with any system"

3. **Point out key endpoint groups:**
   - `/api/v1/clients` - Client management
   - `/api/v1/briefs` - AI brief generation
   - `/api/v1/market/quotes` - Market data
   - `/api/v1/shariah/screen` - Compliance screening

**SAY:** "OpenAPI spec - standard, language-agnostic, well-documented."

**KEY MESSAGE:** "Modern API-first architecture - integrate anywhere."

---

## 🎤 Closing (1 min)

**NAVIGATE BACK TO:** `http://localhost:3000/dashboard`

**SAY:**

> "So in 15 minutes, we've seen:
> 
> ✅ **360° client view** - No more system jumping  
> ✅ **AI-powered briefs** - Meeting prep in seconds, not hours  
> ✅ **Life journey planning** - Beyond transactions to true advice  
> ✅ **Real-time market data** - Informed RMs, better conversations  
> ✅ **Shariah compliance** - Automated, accurate, audit-ready  
> ✅ **Family wealth mapping** - Holistic multi-generational view  
> ✅ **Workflow automation** - Proactive client engagement  
> ✅ **Full observability** - Operations and compliance have control
>
> This is the modern wealth workbench - built for today's RMs, ready for tomorrow's scale."

**PAUSE**

**ASK:** "What would you like to dive deeper into?"

---

## 🎯 Demo Flow Summary (Quick Reference)

| Step | Page | Key Action | Time | Message |
|------|------|------------|------|---------|
| 1 | `/dashboard` | Orient to layout | 1m | Command center |
| 2 | `/clients` | Click client → view 360° | 3m | Full context, one screen |
| 3 | `/briefs` | Open AI brief | 3m | Auto-generated meeting prep |
| 4 | `/journey` | Open journey → view stages | 2m | Life-stage planning |
| 5 | `/journey/investors-like-me` | Search similar clients | 1m | Peer comparison for cross-sell |
| 6 | `/market` | View quotes & news | 2m | Market intelligence |
| 7 | `/shariah` | Screen AAPL or HSBC | 2m | Automated compliance |
| 8 | `/relationships` | View family network | 2m | Family wealth management |
| 9 | `/admin` | Check system health | 2m | Operations visibility |
| 10 | `/actions` | View workflow queue | 1m | Proactive engagement |
| 11* | `:8000/api/docs` | Show API endpoints | 2m | Technical integration |
| Close | `/dashboard` | Summary & Q&A | 1m | Value recap |

**Total:** 15 minutes (20 with API docs)

---

## 🚨 Troubleshooting During Demo

| Problem | Quick Fix | What to Say |
|---------|-----------|-------------|
| No demo clients visible | Check seed data: `cd backend && uv run python -m app.scripts.seed_demo_data` | "Let me refresh the data - normally pre-loaded" |
| Market quotes empty | Expected if no API key | "Live quotes need API key - this is demo mode with cached data" |
| Page loads slowly | Normal for local dev | "Demo laptop - production is optimized and fast" |
| 404 error on page | Check route exists in app/ | "Let me navigate a different way" |
| Brief won't generate | LLM API key missing | "AI features require LLM key - I'll show a pre-generated brief" |
| Shariah screen fails | Service may be down | "Let me show the screening results screen instead" |

**Golden Rule:** If something breaks, don't panic. Say: "In production this is instant, but let me show you another feature while this loads."

---

## 💡 Tips for a Smooth Demo

### Before You Start
- [ ] Practice this clickthrough 3 times
- [ ] Know exactly where to click (muscle memory)
- [ ] Have backup tabs open to key pages
- [ ] Clear browser history/cache for speed
- [ ] Close all other applications

### During the Demo
- **Slow down your cursor** - Audience eyes follow your mouse
- **Narrate before clicking** - "Now I'll click on this client..."
- **Pause after each section** - Let features sink in
- **Use the audience's language** - "AUM" not "total_portfolio_value"
- **Tell stories** - "Imagine an RM with 100 clients on Monday morning..."

### Handling Questions
- **Mid-demo questions:** "Great question - let me finish this section and I'll address it"
- **Technical depth questions:** "Let's park that for the technical deep-dive at the end"
- **Feature requests:** "That's on the roadmap - let me show you what's live today"
- **Competitor comparisons:** "Happy to compare after the demo - let's see the full platform first"

---

## 📊 Success Signals

**You're winning if:**
- ✅ Audience is leaning forward, taking notes
- ✅ Questions are specific: "Can we filter by risk profile?"
- ✅ They're mentally mapping to their workflow: "Our RMs would use this for..."
- ✅ Requests for follow-up: "Can we get a trial?", "Let's schedule a technical review"

**Warning signs:**
- ❌ Silence and no questions (confused or disengaged)
- ❌ Checking phones (not relevant to them)
- ❌ "We already have this" (need to differentiate)
- ❌ Only asking about price (not seeing value)

**If losing them:** Skip to their pain point directly:
- Operations person → Jump to Admin & Audit
- RM → Focus on Briefs & Client view
- Compliance → Go to Shariah & Workflows

---

## 📧 Post-Demo Follow-Up

**Send within 24 hours:**

**Email subject:** "Wealth Workbench Demo Follow-Up - [Company Name]"

**Body:**
```
Hi [Name],

Thank you for your time today exploring the Wealth Workbench.

As discussed, here are the key areas we covered:

✓ 360° client view with real-time portfolios
✓ AI-generated meeting briefs (30 min → 30 sec)
✓ Automated Shariah compliance screening
✓ Life journey planning and workflow automation
✓ Family relationship mapping for UHNW clients

**Next Steps:**
1. [Attach] Architecture overview (diagrams)
2. [Attach] Feature comparison vs. [their current system]
3. [Link] Self-serve sandbox access
4. [Propose] Technical deep-dive with your IT team - [2 date options]

**Questions discussed:**
- [Integration with their custodian]: REST API, 2-week typical integration
- [Security requirements]: SOC 2, encryption at rest, role-based access
- [Pricing]: Sent separate proposal for [X] RM seats

Looking forward to the next conversation!

Best,
[Your name]
```

---

**Version:** 2.0 (Clickthrough Edition)  
**Last Updated:** 2024-11-26  
**Demo Type:** Step-by-step interactive walkthrough  
**Environment:** Fixture mode, localhost:3000
