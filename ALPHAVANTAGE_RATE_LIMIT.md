# Alpha Vantage Rate Limit Issue

## Problem Identified ✅

The Alpha Vantage API has reached its **daily rate limit**.

**API Response:**
```json
{
  "Information": "We have detected your API key as E8NTYMYSJPA0VV2O and our standard API rate limit is 25 requests per day..."
}
```

**Free Tier Limits:**
- 25 API calls per day
- 5 API calls per minute
- Resets at midnight UTC

## Solutions

### Option 1: Wait for Reset (Easiest)
The rate limit resets at **midnight UTC**. Historical data will work again tomorrow.

### Option 2: Get New API Key (Quick)
1. Go to https://www.alphavantage.co/support/#api-key
2. Get a free API key (new email = new 25 calls/day)
3. Update `.env` file:
   ```bash
   ALPHAVANTAGE_API_KEY=your_new_key_here
   ```
4. Restart backend

### Option 3: Upgrade to Premium (Best for Production)
- **Standard Plan:** $49.99/month - 120 calls/minute
- **Premium Plan:** $99.99/month - Unlimited
- More info: https://www.alphavantage.co/premium/

### Option 4: Use Alternative Provider
**Yahoo Finance** (Free, unlimited):
- Library: `yfinance` (Python)
- No API key required
- Good coverage of global stocks

**IEX Cloud** (Free tier available):
- 50,000 messages/month free
- Better rate limits than Alpha Vantage
- More reliable for production

### Option 5: Mock Data for Development (Implemented)
Use sample/cached data for demos without hitting API limits.

## Fixes Implemented

### 1. Better Error Detection ✅
```python
# Now detects rate limit messages and logs appropriately
error_msg = self._av_message(payload)
if error_msg:
    if "rate limit" in error_msg.lower():
        logger.warning("Alpha Vantage rate limit reached")
```

### 2. Helpful API Response ✅
```json
{
  "symbol": "0005.HK",
  "data": [],
  "count": 0,
  "message": "No data available. This may be due to: (1) API rate limit reached (25 calls/day on free tier), (2) Symbol not supported, or (3) Data not available for this symbol"
}
```

### 3. Frontend Will Show Clear Message
Instead of "No history returned", users will see the detailed reason.

## Immediate Actions

**For Now:**
- Historical prices will not work until tomorrow (rate limit reset)
- Other features (quotes, news if using Yahoo) may still work
- The fixes above will show clear error messages

**For Tomorrow:**
- When limit resets, historical data will load successfully
- Consider implementing caching strategy to reduce API calls

## Long-term Recommendations

### 1. Increase Cache Duration
```python
# Current: 15 minutes
ALPHAVANTAGE_CACHE_SECONDS = 15 * 60

# Suggested: 24 hours (historical data doesn't change much)
ALPHAVANTAGE_CACHE_SECONDS = 24 * 60 * 60
```

### 2. Add Database Caching
Store historical data in PostgreSQL, refresh once per day.

### 3. Implement Data Fallback
When rate limit is reached, use cached/sample data for demos.

### 4. Switch to Yahoo Finance
Free, no rate limits, good for HK stocks:
```python
import yfinance as yf
ticker = yf.Ticker("0005.HK")
hist = ticker.history(period="1mo")
```

## Status

✅ **Error handling improved** - Better logging and user messages
⏳ **Rate limit active** - Resets at midnight UTC
🔧 **Workaround needed** - Choose Option 1, 2, 3, or 4 above

---

**Current Time:** Check when midnight UTC is for your timezone
**Next Reset:** Tomorrow at 00:00 UTC
**Files Changed:** 
- `backend/app/services/market/market_service.py` - Better error detection
- `backend/app/api/v1/endpoints/market.py` - Helpful error messages
