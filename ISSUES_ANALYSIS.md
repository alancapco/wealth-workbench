# Data Issues Analysis

## Issue 1: "No active signal" in Today's Priorities ❌

### Root Cause
The priorities display shows "No active signal" because the `journey_signals` table is empty. 

**Code Flow:**
1. Dashboard calls `endpoints.dashboard.myDay()` 
2. Backend calls `journey.my_day(db)` → `ranked_leads(db)`
3. `ranked_leads` queries: `SELECT * FROM journey_signals WHERE active = true`
4. For each client, calls `score_lead(signals, control)`
5. **Line 155 in logic.py:** `return {"score": score, "rankable": True, "reasons": reasons or ["No active signal"]}`
6. When `reasons` array is empty (no signals), defaults to `["No active signal"]`

### Evidence
- **File:** `backend/app/services/journey/logic.py:155`
- **Logic:** `reasons or ["No active signal"]` - fallback when no signals exist
- **Database:** `journey_signals` table is empty or has no active=true records

### Solution Required
The system needs to generate signals based on client conditions:
- `RPQ_EXPIRY` - Risk profile questionnaire expired/expiring
- `SAA_DRIFT` - Strategic asset allocation drift exceeds threshold
- `MARKET_MOVE` - Significant market movements affecting holdings
- `MATURITY` - Products approaching maturity
- `INACTIVITY` - No recent contact
- `OPPORTUNITY` - Market opportunities matching client profile

---

## Issue 2: Feature Confusion - Evaluation vs Wealth Scenarios ⚠️

### Your Question
> "evaluation feature does not look correct to me either, i believe it is to do scenario simulation of clients wealth is it correct?"

### Answer: NO - You're Looking at the Wrong Feature

**What you're seeing in Image 2:**
- **Page:** Priority Evaluation / Book Evaluation & Controls
- **Purpose:** Ranks which CLIENTS to contact based on priority/urgency
- **Features:**
  - Run book evaluation (recalculate client priorities)
  - Set priority control (pin/snooze/dismiss clients)
  - Record contact outcomes
- **Status:** "capability UNCONFIGURED · 0 ranked item(s) · status NO EVALUATION"
  - This means no evaluation has been run yet

**What you're looking for:**
- **Page:** Future Planner (Wealth Projection)
- **Location:** `/portfolio/future-planner`
- **Purpose:** Simulates client WEALTH scenarios over time
- **Features:**
  - Monte Carlo projections
  - Retirement planning
  - Goal funding analysis
  - Scenario testing (what-if analysis)
  - Probability of success calculations

### The Confusion

| Priority Evaluation (what you see) | Future Planner (what you want) |
|-----------------------------------|-------------------------------|
| **WHO** to contact | **HOW MUCH** wealth in future |
| Client ranking/prioritization | Wealth projection/scenarios |
| Signal-based urgency scoring | Time-value calculations |
| "Run book evaluation" button | "Run projection" button |
| Output: Ranked client list | Output: Projected wealth chart |

---

## Fixes Required

### Fix 1: Generate Journey Signals
Create signals for demo clients based on their actual data:

```python
# Need to populate journey_signals table with:
# - RPQ expiry checks (from journey_investor_profiles)
# - SAA drift calculations (from client_portfolio_holdings)
# - Inactivity checks (from client_conversations)
```

### Fix 2: Navigate to Correct Feature
For wealth scenario simulation, go to:
- **URL:** `http://localhost:3000/portfolio/future-planner`
- **Menu:** Portfolio → Future Planner

---

## Priority Evaluation Status

The evaluation shows "NO EVALUATION" because:
1. No priority evaluation has been run via "Run evaluation" button
2. The DEC-03 ranking policy is not configured
3. Zero ranked items means no clients have been evaluated yet

This is NORMAL for a fresh system - you need to click "Run evaluation" to populate the priority list.

---

## Next Steps

1. ✅ **Immediate:** Navigate to `/portfolio/future-planner` for wealth scenarios
2. ⚠️ **Fix signals:** Populate `journey_signals` table with actual client signals
3. 📊 **Run evaluation:** Click "Run evaluation" button to generate priority rankings
4. 🔍 **Verify data:** Check that demo_clients has data with risk profiles, AUM, etc.
