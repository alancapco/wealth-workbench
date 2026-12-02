# UX Restructuring Plan - Client-Centric Tools

## Objective
Move client-specific analytical tools from book-level navigation into client workspace context where they're actually used during client conversations.

## Changes Implemented

### 1. Future Planner → Journey Tab (Advice Section)
**Status:** ✅ PLANNED
**Location:** `frontend/app/journey/recommend/page.tsx` or as component in Journey workspace
**Pattern:** Embedded accordion/expandable section within Advice stage
**Rationale:** Wealth projection is a planning tool used during advice conversations, not a reporting feature

### 2. Currency Exposure → Portfolio Tab (Integrated Card)
**Status:** ✅ PLANNED  
**Location:** Client Portfolio Tab as collapsible card
**Pattern:** Compact card showing top 3-4 currencies with expand/collapse
**Rationale:** FX exposure is portfolio detail, should be visible in context, not require navigation

### 3. Investors Like Me → Portfolio Tab (Peer Comparison Tab)
**Status:** ✅ PLANNED
**Location:** Client Portfolio workspace as dedicated sub-tab or section
**Pattern:** Persistent tab within portfolio context (not modal - substantial feature)
**Rationale:** Peer comparison is validation tool for portfolio decisions, needs dedicated space

## Navigation Changes

### Removed from Opportunities Nav:
- ❌ `/portfolio/future-planner` (moved to client journey)
- ❌ `/portfolio/currency` (integrated into portfolio tab)
- ❌ `/portfolio/investors-like-me` (moved to client portfolio)

### Added to Client Workspace:
- ✅ Journey > Advice section: Wealth Projection component
- ✅ Portfolio Tab: Currency Exposure card (expandable)
- ✅ Portfolio Tab: Peer Comparison section/tab

## Implementation Strategy

### Phase 1: Navigation Cleanup
1. Remove three items from `frontend/lib/navigation.ts`
2. Keep pages functional for direct URL access (don't delete files yet)
3. Update client workspace to include new components

### Phase 2: Client Workspace Integration
1. Add Currency Exposure card to Portfolio tab
2. Add Peer Comparison tab/section to Portfolio
3. Add Future Planner component to Journey Advice section

### Phase 3: Context Auto-Loading
1. All tools should auto-load current client context
2. No re-selection of client required
3. Seamless workflow without context switching

## User Flow Comparison

### BEFORE:
```
RM with Ahmad Rahman open
→ Need retirement projection
→ Click Opportunities → Portfolio → Future Planner
→ Select Ahmad Rahman again from dropdown
→ Set parameters, run projection
→ Navigate back to client
→ Lost conversation flow
```

### AFTER:
```
RM with Ahmad Rahman open in Journey > Advice
→ Scroll to "Wealth Projection" section
→ Already loaded for Ahmad Rahman
→ Adjust parameters, run projection
→ Results right there in advice context
→ Continue building recommendations
→ Zero context switching
```

## Success Metrics

- **Reduced clicks:** 5+ clicks → 1-2 clicks
- **Context retention:** No client re-selection needed
- **Workflow coherence:** Tools appear where conversations happen
- **Cognitive load:** "I'm in advice mode, advice tools are here"

## Next Steps

1. ✅ Update navigation.ts
2. Create Currency Exposure card component
3. Integrate Peer Comparison into Portfolio
4. Add Wealth Projection to Journey
5. Test workflow with real user scenarios

---

**Decision Log:**
- Future Planner: Journey Advice (confirmed)
- Currency: Integrated card (confirmed)  
- Peer Comparison: Tab within portfolio (confirmed, needs thinking)
