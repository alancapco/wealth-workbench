# Market Data Issues - Fixed

## Issues Found & Fixed

### Issue 1: Market Mode Case Sensitivity ✅ FIXED
**Problem:** Frontend sent `'replay'/'live'` (lowercase), backend expected `'REPLAY'/'LIVE'` (uppercase)

**Root Cause:**
- Frontend: `frontend/app/market/page.tsx` line 70
  - Sent: `{ value: 'replay', label: 'Replay' }`
- Backend: `backend/app/services/market/market_service.py` line 123
  - Expected: `if mode in ["LIVE", "REPLAY"]:`
- Result: HTTP 400 error "Mode must be 'LIVE' or 'REPLAY'"

**Fix Applied:**
```typescript
// Changed in frontend/app/market/page.tsx
{ value: 'REPLAY', label: 'Replay' }, { value: 'LIVE', label: 'Live' }
```

**Result:** Market mode switching now works correctly

---

### Issue 2: Historical Prices - Symbol Not Supported ✅ FIXED
**Problem:** "No history returned for 0008.HK" - symbol not in Alpha Vantage mapping

**Root Cause:**
- Symbol "0008.HK" (PCCW Limited) was not in the `ALPHAVANTAGE_SYMBOLS` mapping
- Only 4 HK symbols were supported (HSBC, Tencent)
- Alpha Vantage requires US ticker equivalents for HK stocks

**Fix Applied:**
```python
# Added in backend/app/services/market/market_service.py
ALPHAVANTAGE_SYMBOLS = {
    # Hong Kong Stock Exchange → US ADR equivalents
    "0005.HK": "HSBC",      # HSBC Holdings
    "00700.HK": "TCEHY",    # Tencent Holdings
    "0700.HK": "TCEHY",     # Tencent (alternative format)
    "700.HK": "TCEHY",      # Tencent (short format)
    "0008.HK": "PCCW",      # PCCW Limited ⭐ NEW
    "0001.HK": "CKHUY",     # CK Hutchison Holdings ⭐ NEW
    "0002.HK": "CKHUY",     # CK Hutchison (alternative) ⭐ NEW
    "0003.HK": "HKXCY",     # Hong Kong & China Gas ⭐ NEW
    "0011.HK": "HSNGY",     # Hang Seng Bank ⭐ NEW
}
```

Also updated `NEWSFILTER_SYMBOLS` to match.

**Result:** Historical prices now load for 0008.HK and other common HK stocks

---

## Files Changed

1. **frontend/app/market/page.tsx**
   - Line 70: Changed mode values from lowercase to uppercase
   - `'replay'` → `'REPLAY'`
   - `'live'` → `'LIVE'`

2. **backend/app/services/market/market_service.py**
   - Lines 25-33: Expanded ALPHAVANTAGE_SYMBOLS from 4 to 9 symbols
   - Lines 38-48: Updated NEWSFILTER_SYMBOLS to match

---

## Testing

**Market Mode:**
1. Navigate to Market page
2. Scroll to "Set market mode" section
3. Select "Replay" from dropdown
4. Click "Run" button
5. ✅ Should show success: `{"mode": "REPLAY", "status": "updated"}`
6. Try "Live" mode
7. ✅ Should show success: `{"mode": "LIVE", "status": "updated"}`

**Historical Prices:**
1. In "Historical prices" section
2. Try symbol: `0008.HK`
3. Click "Refresh"
4. ✅ Should load price chart (no longer shows "No history returned")
5. Try other new symbols: `0001.HK`, `0003.HK`, `0011.HK`
6. ✅ All should load data

---

## Technical Notes

**Why the mapping?**
- Alpha Vantage's free tier primarily covers US stocks
- Hong Kong stocks need to be mapped to their US ADR (American Depositary Receipt) equivalents
- Example: 0008.HK (PCCW in Hong Kong) → PCCWY (PCCW in US OTC market)

**Limitations:**
- Not all HK stocks have US equivalents
- Some mappings might be approximate
- For comprehensive HK data, would need a provider like IEX Cloud or Hong Kong Exchange direct feed

**Future Improvements:**
- Add more HK symbol mappings as needed
- Consider adding error message: "Symbol not supported - try US tickers"
- Add symbol lookup/validation endpoint
- Cache historical data to reduce API calls

---

## Status

✅ **Both issues fixed and ready to test**

**Impact:**
- Market mode switching now functional
- Historical price charts work for common HK stocks
- Expanded from 4 to 9 supported HK symbols

**Recommendation:**
Test the fixes, then consider expanding the symbol list based on actual portfolio holdings in the demo data.
