# Implementation Summary - UX Restructuring

## ✅ Decisions Finalized

### 1. Future Planner → Journey Advice Section
**Pattern:** Embedded component within advice workflow
**Location:** Journey > Recommend stage
**UX:** Auto-loads current client, expandable/collapsible

### 2. Currency Exposure → Portfolio Integrated Card  
**Pattern:** Compact card with expand/collapse
**Location:** Client Portfolio view
**UX:** Shows top 3-4 currencies, expands for full breakdown

### 3. Peer Comparison → Floating Compare Button (Option C) ✅
**Pattern:** Side panel overlay triggered from portfolio
**Location:** Asset Allocation section with "Compare to Peers" button
**UX:** Opens side drawer/panel without leaving portfolio context

---

## Implementation Architecture

### Component Structure:

```
frontend/components/
├── client-workspace/
│   ├── CurrencyExposureCard.tsx ⭐ NEW
│   │   └── Compact view: Top currencies with chart
│   │   └── Expandable: Full breakdown
│   │
│   ├── PeerComparisonPanel.tsx ⭐ NEW
│   │   └── Side panel/drawer component
│   │   └── Triggered from "Compare" button
│   │
│   └── FuturePlannerEmbed.tsx ⭐ NEW
│       └── Embedded wealth projection
│       └── Used in Journey Advice section
│
└── ui/
    └── sheet.tsx (side drawer primitive)
```

### Integration Points:

**1. Client Portfolio Page**
```tsx
// In Asset Allocation section
<Card>
  <CardHeader>
    <div className="flex justify-between">
      <CardTitle>Asset Allocation</CardTitle>
      <Button onClick={() => setPeerPanelOpen(true)}>
        📊 Compare to Peers
      </Button>
    </div>
  </CardHeader>
  
  <CardContent>
    {/* Pie chart */}
    <AllocationChart data={allocation} />
    
    {/* Currency breakdown card */}
    <CurrencyExposureCard clientId={clientId} />
  </CardContent>
</Card>

{/* Peer comparison side panel */}
<PeerComparisonPanel 
  open={peerPanelOpen}
  onClose={() => setPeerPanelOpen(false)}
  clientId={clientId}
/>
```

**2. Journey Advice Section**
```tsx
// In Journey > Recommend page
<section className="advice-planning">
  <h3>Wealth Planning & Projections</h3>
  
  <FuturePlannerEmbed 
    clientId={clientId}
    defaultExpanded={false}
  />
  
  {/* Other advice tools */}
</section>
```

---

## User Flow After Implementation

### Scenario: RM advising Ahmad Rahman on allocation

**Before (old way):**
1. Open Ahmad Rahman client page
2. See allocation is 70% equities
3. Navigate to Opportunities > Portfolio > Investors Like Me
4. Select Ahmad Rahman again from dropdown
5. Wait for load
6. See peers average 55% equities
7. Navigate back to client
8. Lost context, have to remember 55% vs 70%

**After (new way):**
1. Open Ahmad Rahman portfolio tab
2. See allocation is 70% equities
3. Click "📊 Compare to Peers" button
4. Side panel slides in showing: "Peers: 55% equities (you: 70%)"
5. See visual comparison side-by-side
6. Close panel, still in portfolio context
7. Can immediately discuss with client: "You're more aggressive than peers"

**Time saved:** ~30 seconds
**Context switches:** 2 → 0
**Cognitive load:** High → Low

---

## Technical Implementation Steps

### Phase 1: Create Components ✅ NEXT
1. Create `CurrencyExposureCard.tsx` - compact currency breakdown
2. Create `PeerComparisonPanel.tsx` - side drawer for peer data
3. Create `FuturePlannerEmbed.tsx` - embedded wealth projection

### Phase 2: Integrate into Client Workspace
1. Add CurrencyExposureCard to Portfolio section
2. Add "Compare to Peers" button with panel trigger
3. Add FuturePlannerEmbed to Journey Advice page

### Phase 3: Polish & Test
1. Auto-load client context (no re-selection)
2. Smooth animations for panel open/close
3. Keyboard shortcuts (ESC to close panel)
4. Mobile responsive behavior

---

## Design Specifications

### Peer Comparison Panel:
- **Width:** 480px side panel (desktop)
- **Position:** Slides from right
- **Backdrop:** Semi-transparent overlay
- **Content:** 
  - Header: "Compare [Client Name] to Peers"
  - Your allocation (left column)
  - Peer average (right column)
  - Difference indicators (▲▼)
  - Insights/notes
- **Close:** X button, ESC key, click backdrop

### Currency Card:
- **Size:** Medium card (not full width)
- **Default view:** Top 3 currencies as horizontal bars
- **Expanded:** Full currency table with FX rates
- **Toggle:** "Show all currencies" / "Show less" link

### Future Planner Embed:
- **Layout:** Accordion/collapsible section
- **Default:** Collapsed with preview (current AUM, projected value)
- **Expanded:** Full projection form + results
- **State:** Remembers expansion state per client

---

## Success Criteria

✅ **Zero context switching** - All tools work within client context
✅ **One-click access** - Maximum 1 click to open peer comparison
✅ **Visual coherence** - Side panel doesn't disrupt main view
✅ **Performance** - Panel opens in <200ms
✅ **Intuitive** - RM immediately understands "Compare to Peers" button

---

**Status:** Ready to implement
**Next:** Create the three new components
