# Wealth Workbench Demo Script

**Demo Duration:** 15-20 minutes  
**Audience:** Wealth management executives, relationship managers, compliance officers  
**Goal:** Showcase how the Wealth Workbench streamlines client management, portfolio oversight, and regulatory compliance

---

## Pre-Demo Setup ✓

**Before the audience arrives:**

```bash
./start.sh
```

- Ensure both frontend (localhost:3000) and backend (localhost:8000) are running
- Verify demo data is loaded (fixture clients visible)
- Have 2-3 browser tabs pre-opened: Dashboard, Market, Admin
- Clear browser console logs
- Set browser zoom to 100% for optimal viewing

**Demo credentials:** Fixture mode (auto-authenticated as RM with demo book)

---

## Demo Flow

### 1. Opening Hook (2 minutes)

**Start on: Dashboard** (`http://localhost:3000/dashboard`)

> "Welcome to the Wealth Workbench - a modern relationship manager's command center. Unlike traditional wealth platforms that scatter client data across multiple systems, we bring everything into one unified workbench."

**Key points to highlight:**
- **Single pane of glass** - All client data, portfolios, compliance, and workflows in one place
- **Real-time market integration** - Live quotes and news feeds
- **AI-powered insights** - Automated briefs, priority scoring, and advice generation
- **Shariah compliance tools** - Built-in screening for Islamic finance

**Show the navigation:**
- Point out the main sections: Clients, Briefs, Journey, Market, Relationships, Admin
- Mention this is a **fixture demo environment** with safe demo data

---

### 2. Client Book Overview (3 minutes)

**Navigate to: Clients** (`http://localhost:3000/clients`)

> "Let's start with the client book - the heart of any RM's day."

**Demonstrate:**
1. **Client list view** - Show the demo clients (Mr. Abdullah Al-Rashid, Mrs. Sarah Chen, etc.)
   - Point out key metrics: AUM, risk profile, last contact date
   - Highlight the search and filter capabilities

2. **Click on a high-value client** (e.g., Abdullah Al-Rashid)
   - Show the **360° client view**:
     - Personal info & contact details
     - Portfolio summary with asset allocation
     - Recent interactions & meeting history
     - Relationship family tree (if DEC-06 enabled)
     - Risk profile and investment objectives

3. **Portfolio tab** - Drill into holdings
   - Show individual positions (equities, bonds, funds)
   - Real-time valuations (if Alpha Vantage connected)
   - Performance metrics

**Key message:** "In 30 seconds, an RM can see everything about a client - no switching between systems, no outdated spreadsheets."

---

### 3. AI-Powered Client Briefs (3 minutes)

**Navigate to: Briefs** (`http://localhost:3000/briefs`)

> "Now, imagine you have 50+ client meetings this week. How do you prepare? This is where AI comes in."

**Demonstrate:**
1. **Brief list** - Show auto-generated client briefs
   - Point out: Generated dates, client names, priority flags

2. **Open a brief** (click on one)
   - Show the structured brief sections:
     - **Executive Summary** - Quick snapshot
     - **Portfolio Overview** - Current holdings and allocation
     - **Market Context** - Relevant news and signals
     - **Action Items** - Suggested next steps
     - **Compliance Notes** - Risk/suitability flags

3. **Generation process** (mention, don't show):
   - "These are generated on-demand by our LLM integration"
   - "Pulls data from: holdings, transactions, market news, interaction history"
   - "Updates automatically when market conditions change"

**Key message:** "Walk into every client meeting fully prepared - briefs that used to take 30 minutes are now generated in seconds."

---

### 4. Client Journey & Life Events (2 minutes)

**Navigate to: Journey** (`http://localhost:3000/journey`)

> "Wealth management isn't just about returns - it's about life events. Retirement, education, inheritance, business exits."

**Demonstrate:**
1. **Journey list view** - Show active client journeys
   - Point out journey types: Retirement planning, Education funding, Estate planning
   - Show status indicators and timelines

2. **Click on a journey** (e.g., "Retirement Planning - Abdullah")
   - Show the **multi-stage workflow**:
     - Discovery phase → Planning → Execution → Monitoring
   - Highlight milestone tracking
   - Show linked products and recommendations

3. **Investors Like Me** (if time permits)
   - Navigate to `http://localhost:3000/journey/investors-like-me`
   - Show peer comparison: "Find clients with similar AUM, risk profile, life stage"
   - Demonstrate how RMs can cross-sell based on peer portfolios

**Key message:** "Move beyond transactional advice to true life-stage planning with structured journeys."

---

### 5. Market Intelligence (2 minutes)

**Navigate to: Market** (`http://localhost:3000/market`)

> "RMs need to stay on top of markets without becoming full-time analysts."

**Demonstrate:**
1. **Live quotes** (if Alpha Vantage API key configured)
   - Show real-time prices for major indices (S&P 500, HSI, STI)
   - Point out: Price, change %, volume, timestamp

2. **Market news feed**
   - Scroll through headlines from Newsfilter + Yahoo Finance
   - Show relevance tagging (by symbol, sector, region)
   - Click on a news item to show full article

3. **Market signals** (if data exists)
   - Show algorithmic alerts: "Unusual volume on HSBC"
   - Risk indicators: Volatility spikes, sector rotation

**Key message:** "Actionable market intelligence - filtered for what matters to your book."

---

### 6. Shariah Compliance (2 minutes)

**Navigate to: Shariah** (`http://localhost:3000/shariah`)

> "For Islamic finance clients, Shariah compliance is non-negotiable. Manual screening is slow and error-prone."

**Demonstrate:**
1. **Screening dashboard**
   - Show the instrument screening interface
   - Enter a ticker (e.g., "AAPL" or "HSBC")
   
2. **Screening results**
   - Display compliance verdict: Compliant / Non-compliant / Doubtful
   - Show screening criteria:
     - Business activity screen (no pork, alcohol, gambling, conventional finance)
     - Financial ratios (debt/assets, interest income)
     - AAOIFI standard references

3. **Bulk portfolio screening** (mention feature)
   - "Screen entire client portfolios in one click"
   - "Automated alerts when holdings fall out of compliance"

**Key message:** "Built-in Shariah tools ensure you never miss a compliance issue - critical for GCC and Southeast Asian markets."

---

### 7. Relationship Networks & Families (2 minutes)

**Navigate to: Relationships** (`http://localhost:3000/relationships`)

> "High-net-worth clients don't invest in isolation - they're part of family networks."

**Demonstrate:**
1. **Family graph view**
   - Show visual relationship map (if DEC-06 enabled)
   - Point out: Primary client, spouse, children, entities (trusts, companies)
   - Highlight aggregated family AUM

2. **Household consolidation**
   - Show how multiple accounts roll up to household level
   - Demonstrate consolidated reporting

3. **Multi-generational planning**
   - "Track wealth transfer from Gen 1 → Gen 2 → Gen 3"
   - "Ensure investment policies align across the family"

**Key message:** "Understand the full relationship web - critical for succession planning and cross-generational wealth management."

---

### 8. Admin & Compliance (2 minutes)

**Navigate to: Admin** (`http://localhost:3000/admin`)

> "Behind the scenes, compliance and operations teams need visibility and control."

**Demonstrate:**
1. **System health dashboard**
   - Show data provider status (Alpha Vantage, Newsfilter, LLM)
   - Point out: Green = configured, Red = missing API key
   - Database and schema version checks

2. **Audit trail** (if visible)
   - Show logged events: client views, brief generations, portfolio changes
   - Highlight timestamps and user tracking

3. **Configuration management**
   - Feature flags: Enable/disable DEC-06, DEC-07, Neo4j graph
   - Mention: "Toggle new features without code deployments"

4. **CRM sync** (mention if HubSpot integration visible)
   - "Bi-directional sync with CRM systems"
   - "No duplicate data entry between wealth platform and sales tools"

**Key message:** "Operations and compliance have full observability - audit trails, health monitoring, and configuration control."

---

### 9. Workflow & Actions (1 minute)

**Navigate to: Actions** (`http://localhost:3000/actions`)

> "Modern wealth management is about workflows, not just data."

**Demonstrate:**
1. **Action queue** - Show pending tasks
   - Follow-up calls
   - Review alerts (suitability, risk limits)
   - Document submissions

2. **Workflow automation**
   - "Trigger actions based on events: market drops, client birthdays, rebalancing thresholds"
   - Show workflow stages (optional, if visible)

**Key message:** "Never miss a client touchpoint - automated workflows keep you proactive, not reactive."

---

### 10. Technical Architecture Deep-Dive (Optional - 2 minutes)

**For technical audiences, show:**

**Navigate to: API Docs** (`http://localhost:8000/api/docs`)

> "Built on modern, scalable architecture."

**Highlight:**
- **Backend:** FastAPI (Python) - Fast, type-safe REST API
- **Frontend:** Next.js (React) - Server-rendered, optimized for performance
- **Database:** PostgreSQL + TimescaleDB (time-series) + pgvector (AI embeddings)
- **Cache:** Redis for session management and rate limiting
- **Optional:** Neo4j graph database for relationship networks

**Show API endpoints:**
- GET `/api/v1/clients` - Client list
- GET `/api/v1/market/quotes` - Real-time quotes
- POST `/api/v1/briefs/generate` - AI brief generation

**Deployment:**
- Fully containerized (Docker Compose)
- Cloud-ready (ECS, Kubernetes)
- Fixture auth for demos, OIDC-ready for production

**Key message:** "Enterprise-grade stack, battle-tested technologies, cloud-native from day one."

---

## Closing (1 minute)

**Return to: Dashboard**

> "So in summary, the Wealth Workbench gives relationship managers:
> 
> ✓ **Unified client view** - One platform, no data silos  
> ✓ **AI-powered insights** - Automated briefs and prioritization  
> ✓ **Real-time market data** - Stay informed without switching tools  
> ✓ **Compliance built-in** - Shariah screening, audit trails, risk monitoring  
> ✓ **Workflow automation** - Proactive client engagement, not reactive  
> ✓ **Family & relationship mapping** - Multi-generational planning  
>
> This isn't just wealth management software - it's a force multiplier for your RMs."

**Call to action:**
- "Let's discuss your specific use cases"
- "Questions about integration with your existing systems?"
- "Would you like to see a customized demo with your data?"

---

## Q&A Preparation

**Common questions and answers:**

### "What data sources do you integrate with?"
- **Market data:** Alpha Vantage, Yahoo Finance (live quotes, historical data)
- **News:** Newsfilter API, Yahoo Finance RSS
- **CRM:** HubSpot (bi-directional sync, more coming)
- **Custodians:** API-ready architecture (integrate via REST)

### "How does the AI brief generation work?"
- Uses OpenAI-compatible LLM API (GPT-4, Claude, or private models)
- Pulls client holdings, transaction history, risk profile, market news
- Generates structured briefs with executive summary, portfolio analysis, action items
- Configurable templates per firm's requirements

### "Is this production-ready?"
- Backend: Yes - FastAPI + PostgreSQL, proven at scale
- Frontend: Yes - Next.js, enterprise-grade React framework
- Auth: Fixture mode for demos; OIDC integration for production
- Deployment: Containerized, tested on AWS ECS and local Docker

### "What about security and compliance?"
- **Data encryption:** TLS in transit, encryption at rest configurable
- **Access control:** Role-based permissions (RMs, compliance, ops)
- **Audit trails:** Every action logged with user/timestamp
- **Regulatory compliance:** Designed for MiFID II, SEC, MAS (audit trails, suitability records)

### "Can we customize this for our firm?"
- **White-label ready:** Rebrand UI with your colors, logo, terminology
- **Configurable workflows:** Define your own journey stages, approval flows
- **Custom integrations:** REST API for your proprietary systems
- **Multi-tenancy:** One deployment, multiple books/teams isolated

### "What's the roadmap?"
- **Phase 1 (Current):** Client book, briefs, market data, Shariah tools
- **Phase 2:** Advanced portfolio analytics, rebalancing engine
- **Phase 3:** Client portal (self-service), mobile app for RMs
- **Phase 4:** Predictive analytics (churn risk, next-best-action)

### "How long to deploy?"
- **Pilot/POC:** 2-4 weeks (fixture data, single team)
- **Production (single market):** 8-12 weeks (OIDC, custodian integration, compliance review)
- **Enterprise rollout:** 3-6 months (multi-region, full CRM sync, custom workflows)

### "What's the pricing model?"
- **Subscription per RM seat:** Typical SaaS model
- **Or tiered by AUM:** Enterprise pricing for large books
- **Professional services:** Integration, customization, training (separate)

---

## Demo Tips

### Do's ✓
- **Practice the flow** - Run through 2-3 times before live demo
- **Know your data** - Memorize demo client names, portfolios
- **Slow down** - Don't rush; let features sink in
- **Tell stories** - "Imagine an RM with 100 clients and market volatility..."
- **Invite interaction** - "What would you want to see in a brief?"
- **Have a backup plan** - If live APIs fail, show mock data

### Don'ts ✗
- **Don't apologize** for fixture data - "This is a safe demo environment"
- **Don't get lost in code** - Keep it business-focused (unless technical audience)
- **Don't skip the why** - Always tie features to RM pain points
- **Don't oversell** - Be honest about what's live vs. roadmap
- **Don't ignore errors** - If something breaks, acknowledge and move on

---

## Post-Demo Follow-Up

**Send within 24 hours:**
1. **Demo recording** (if permitted)
2. **Architecture diagrams** (from README.md)
3. **Feature comparison matrix** (vs. competitors)
4. **Pricing proposal** (seats, AUM tiers)
5. **Reference clients** (if available)
6. **Trial access link** (self-serve sandbox)

**Next steps:**
- Schedule technical deep-dive with their IT team
- Security questionnaire exchange
- POC scope and timeline discussion
- Executive steering committee presentation

---

## Troubleshooting During Demo

| Issue | Quick Fix |
|-------|-----------|
| Frontend won't load | Check `./start.sh` logs; restart with `./stop.sh && ./start.sh` |
| No demo clients visible | Run `cd backend && uv run python -m app.scripts.seed_demo_data` |
| Market quotes missing | Mention: "Live data requires API key; showing cached data" |
| Slow performance | Close other tabs; mention: "Demo laptop, production is faster" |
| Auth error (fixture mode) | Check `.env` has `AUTH_MODE=fixture` and `APP_ENV=development` |
| Database error | Check Docker: `docker compose ps` - postgres should be Up |

---

## Demo Customization by Audience

### For C-Level / Business Executives
- **Focus:** ROI, efficiency gains, competitive advantage
- **Skip:** Technical architecture, API details
- **Emphasize:** Client satisfaction, RM productivity (20% time savings), compliance risk reduction

### For Relationship Managers
- **Focus:** Daily workflows, ease of use, mobile access
- **Skip:** Admin, system health, compliance backend
- **Emphasize:** Client briefs, quick data access, meeting preparation

### For Compliance Officers
- **Focus:** Audit trails, Shariah screening, risk monitoring, suitability tracking
- **Skip:** Market news, client journey stories
- **Emphasize:** Regulatory reporting, alerting, breach detection

### For IT / Technology Teams
- **Focus:** Architecture, APIs, integrations, security, scalability
- **Show:** API docs (`/api/docs`), database schema, Docker setup
- **Emphasize:** Modern stack (FastAPI, Next.js, PostgreSQL), cloud-native, open standards

---

## Success Metrics

**A successful demo achieves:**
1. ✓ Audience asks detailed questions about their specific use cases
2. ✓ Request for POC or trial access
3. ✓ Introduction to other stakeholders (IT, compliance, operations)
4. ✓ Clear understanding of value proposition (not just features)
5. ✓ Follow-up meeting scheduled within 1 week

**Red flags (pivot or re-engage):**
- ✗ No questions asked (disengaged or confused)
- ✗ "We already have something like this" (differentiate or qualify out)
- ✗ Focus only on price (not seeing value)
- ✗ "We'll get back to you" with no next steps (get commitment)

---

## Additional Resources

- **Full documentation:** `/README.md`
- **Architecture diagrams:** Mermaid charts in README
- **API documentation:** `http://localhost:8000/api/docs`
- **Demo data details:** `/demo_data/README.md`
- **Deployment guide:** `/deliverables/*.md`

---

**Version:** 1.0  
**Last updated:** 2024-11-26  
**Demo environment:** Fixture mode with safe demo data  
**Contact:** [Your sales/demo team contact]
