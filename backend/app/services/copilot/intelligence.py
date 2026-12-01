"""
Copilot Intelligence Engine

Proactive analysis for relationship managers:
- Client gap analysis (what's missing)
- News matching (relevant to client portfolio)
- Recommendation generation (prioritized actions)
"""
from __future__ import annotations

import logging
from datetime import UTC, date, datetime, timedelta
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.client_data import ClientPortfolioHolding, DemoClient
from app.models.journey import JourneyDocument, JourneyEvent, JourneyFinancialProfile, JourneyGoal, JourneyInvestorProfile

logger = logging.getLogger(__name__)


class CopilotIntelligence:
    """Proactive intelligence engine for wealth management copilot."""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def analyze_client(
        self, client_id: UUID, stage: str, view: dict | None = None
    ) -> dict:
        """
        Comprehensive client analysis.

        Returns:
        - Profile completeness
        - Document status (expired, expiring)
        - Goals progress
        - Portfolio state
        - Identified gaps
        - Urgency score
        """
        if view is None:
            # Will be populated by caller with client_360 data
            view = {}

        gaps = await self.get_client_gaps(client_id)

        # Calculate profile completeness
        completeness = await self._calculate_completeness(client_id, view)

        # Urgency scoring
        urgency_score = self._calculate_urgency(gaps)

        return {
            "client_id": str(client_id),
            "stage": stage,
            "completeness": completeness,
            "gaps": gaps,
            "urgency_score": urgency_score,
            "analyzed_at": datetime.now(UTC).isoformat(),
        }

    async def get_client_gaps(self, client_id: UUID) -> list[dict]:
        """
        Identify what's missing for this client.

        Returns list of gaps with:
        - type: document_expired, profile_incomplete, goal_at_risk, etc.
        - severity: HIGH, MEDIUM, LOW
        - description: Human-readable description
        - action: Suggested action
        """
        gaps = []
        today = date.today()

        # Check investor profile
        investor = await self.db.get(JourneyInvestorProfile, client_id)
        if investor:
            # RPQ expiry check
            if investor.expiry_date:
                try:
                    expiry = datetime.fromisoformat(str(investor.expiry_date)).date() if isinstance(investor.expiry_date, str) else investor.expiry_date
                    days_to_expiry = (expiry - today).days

                    if days_to_expiry < 0:
                        gaps.append({
                            "type": "document_expired",
                            "severity": "HIGH",
                            "description": f"RPQ expired {abs(days_to_expiry)} days ago",
                            "action": "schedule_rpq_refresh",
                            "field": "rpq_expiry",
                            "urgency": 100,
                        })
                    elif days_to_expiry <= 30:
                        gaps.append({
                            "type": "document_expiring",
                            "severity": "HIGH" if days_to_expiry <= 10 else "MEDIUM",
                            "description": f"RPQ expires in {days_to_expiry} days",
                            "action": "schedule_rpq_refresh",
                            "field": "rpq_expiry",
                            "urgency": 90 if days_to_expiry <= 10 else 70,
                        })
                except (ValueError, TypeError, AttributeError):
                    logger.warning("Could not parse RPQ expiry date for client %s", client_id)

            # CKA check
            if not investor.cka_passed:
                gaps.append({
                    "type": "profile_incomplete",
                    "severity": "MEDIUM",
                    "description": "CKA assessment not completed",
                    "action": "complete_cka",
                    "field": "cka_passed",
                    "urgency": 60,
                })

            # Vulnerable client flag
            if investor.vulnerable:
                gaps.append({
                    "type": "compliance_alert",
                    "severity": "HIGH",
                    "description": "Vulnerable client - enhanced due diligence required",
                    "action": "review_vulnerability_status",
                    "field": "vulnerable",
                    "urgency": 85,
                })

        else:
            gaps.append({
                "type": "profile_missing",
                "severity": "HIGH",
                "description": "Investor profile not created",
                "action": "create_investor_profile",
                "field": "investor_profile",
                "urgency": 95,
            })

        # Check financial profile
        financial = await self.db.get(JourneyFinancialProfile, client_id)
        if financial:
            # Check if key fields are set
            if not financial.investment_objective:
                gaps.append({
                    "type": "profile_incomplete",
                    "severity": "MEDIUM",
                    "description": "Investment objective not set",
                    "action": "confirm_investment_objective",
                    "field": "investment_objective",
                    "urgency": 65,
                })
        else:
            gaps.append({
                "type": "profile_missing",
                "severity": "HIGH",
                "description": "Financial profile not created",
                "action": "create_financial_profile",
                "field": "financial_profile",
                "urgency": 90,
            })

        # Check documents
        docs_stmt = select(JourneyDocument).where(JourneyDocument.client_id == client_id)
        docs_result = await self.db.execute(docs_stmt)
        documents = docs_result.scalars().all()

        kyc_found = False
        for doc in documents:
            if doc.document_type == "KYC":
                kyc_found = True
                if doc.expires_on:
                    try:
                        expiry = datetime.fromisoformat(str(doc.expires_on)).date() if isinstance(doc.expires_on, str) else doc.expires_on
                        days_to_expiry = (expiry - today).days

                        if days_to_expiry < 0:
                            gaps.append({
                                "type": "document_expired",
                                "severity": "HIGH",
                                "description": f"KYC expired {abs(days_to_expiry)} days ago",
                                "action": "refresh_kyc",
                                "field": "kyc_document",
                                "urgency": 95,
                            })
                        elif days_to_expiry <= 60:
                            gaps.append({
                                "type": "document_expiring",
                                "severity": "MEDIUM",
                                "description": f"KYC expires in {days_to_expiry} days",
                                "action": "refresh_kyc",
                                "field": "kyc_document",
                                "urgency": 65,
                            })
                    except (ValueError, TypeError, AttributeError):
                        logger.warning("Could not parse KYC expiry for client %s", client_id)

        if not kyc_found:
            gaps.append({
                "type": "document_missing",
                "severity": "HIGH",
                "description": "KYC document not on file",
                "action": "upload_kyc",
                "field": "kyc_document",
                "urgency": 90,
            })

        # Check goals
        goals_stmt = select(JourneyGoal).where(JourneyGoal.client_id == client_id)
        goals_result = await self.db.execute(goals_stmt)
        goals = goals_result.scalars().all()

        if not goals:
            gaps.append({
                "type": "goals_missing",
                "severity": "LOW",
                "description": "No financial goals defined",
                "action": "define_goals",
                "field": "goals",
                "urgency": 40,
            })
        else:
            # Check goal progress
            for goal in goals:
                if goal.target_usd and goal.current_usd is not None:
                    progress = (goal.current_usd / goal.target_usd * 100) if goal.target_usd > 0 else 0
                    if progress < 50 and goal.target_date:
                        try:
                            target = datetime.fromisoformat(str(goal.target_date)).date() if isinstance(goal.target_date, str) else goal.target_date
                            days_remaining = (target - today).days
                            if days_remaining < 365 and progress < 70:
                                gaps.append({
                                    "type": "goal_at_risk",
                                    "severity": "MEDIUM",
                                    "description": f"Goal '{goal.name}' behind schedule ({progress:.0f}% complete, {days_remaining} days left)",
                                    "action": "review_goal_strategy",
                                    "field": f"goal_{goal.id}",
                                    "urgency": 55,
                                })
                        except (ValueError, TypeError, AttributeError):
                            pass

        # Sort by urgency
        gaps.sort(key=lambda g: g.get("urgency", 0), reverse=True)

        return gaps

    async def match_news_to_client(
        self, client_id: UUID, news_items: list[dict], view: dict | None = None
    ) -> list[dict]:
        """
        Match news items to client based on:
        - Holdings (direct ticker match)
        - Sector exposure
        - Geography
        - Investment objectives

        Returns news items with relevance scores and reasons.
        """
        if not news_items:
            return []

        matched = []

        # Get client holdings
        holdings_stmt = select(ClientPortfolioHolding).where(
            ClientPortfolioHolding.client_id == client_id
        )
        holdings_result = await self.db.execute(holdings_stmt)
        holdings = holdings_result.scalars().all()

        client_symbols = {h.asset_name.upper() for h in holdings if h.asset_name}

        # Get client profile for context
        client = await self.db.get(DemoClient, client_id)
        investor = await self.db.get(JourneyInvestorProfile, client_id)
        financial = await self.db.get(JourneyFinancialProfile, client_id)

        for news in news_items:
            relevance_score = 0
            reasons = []

            # Direct holding match (highest priority)
            news_symbols = news.get("symbols", [])
            if isinstance(news_symbols, list):
                news_symbols_upper = {str(s).upper() for s in news_symbols}
                matching = client_symbols & news_symbols_upper
                if matching:
                    relevance_score += 60
                    reasons.append(f"Holds {', '.join(matching)}")

            # Title/content keyword matching with holdings
            title = (news.get("title", "") or "").upper()
            content = (news.get("content", "") or "").upper()
            for symbol in client_symbols:
                if symbol in title or symbol in content:
                    relevance_score += 40
                    reasons.append(f"Mentions {symbol}")
                    break

            # Geography match
            if client and client.country:
                country_upper = client.country.upper()
                if country_upper in title or country_upper in content:
                    relevance_score += 20
                    reasons.append(f"Relevant to {client.country}")

            # Shariah compliance
            if client and client.shariah_compliant:
                shariah_keywords = ["SHARIAH", "ISLAMIC", "HALAL", "SUKUK", "AAOIFI"]
                if any(kw in title or kw in content for kw in shariah_keywords):
                    relevance_score += 25
                    reasons.append("Shariah-related")

            # Investment objective alignment
            if financial and financial.investment_objective:
                obj = financial.investment_objective.upper()
                if obj == "GROWTH" and any(kw in title for kw in ["TECH", "GROWTH", "EQUITY", "STOCK"]):
                    relevance_score += 15
                    reasons.append("Matches growth objective")
                elif obj == "INCOME" and any(kw in title for kw in ["BOND", "DIVIDEND", "YIELD", "INCOME"]):
                    relevance_score += 15
                    reasons.append("Matches income objective")

            # Only include if reasonably relevant
            if relevance_score >= 20:
                matched.append({
                    **news,
                    "relevance_score": relevance_score,
                    "relevance_reasons": reasons,
                })

        # Sort by relevance
        matched.sort(key=lambda n: n.get("relevance_score", 0), reverse=True)

        return matched

    async def generate_recommendations(
        self,
        client_id: UUID,
        stage: str,
        gaps: list[dict],
        relevant_news: list[dict],
        view: dict,
    ) -> list[dict]:
        """
        Generate prioritized recommendations based on:
        1. Urgent blockers (HIGH severity gaps)
        2. Market opportunities (relevant news)
        3. Stage-specific guidance
        4. Proactive suggestions

        Returns list of recommendations with urgency scores.
        """
        recommendations = []

        # Priority 1: Urgent blockers from gaps
        for gap in gaps:
            if gap.get("severity") == "HIGH":
                recommendations.append({
                    "type": "URGENT_ACTION",
                    "title": gap["description"],
                    "reason": "Required to proceed with client transactions",
                    "action": gap.get("action"),
                    "urgency": gap.get("urgency", 90),
                    "category": "blocker",
                })

        # Priority 2: Market-driven opportunities from news
        for news in relevant_news[:3]:  # Top 3 most relevant
            if news.get("relevance_score", 0) > 50:
                recommendations.append({
                    "type": "MARKET_OPPORTUNITY",
                    "title": f"Market update: {news.get('title', '')[:60]}...",
                    "reason": ", ".join(news.get("relevance_reasons", [])),
                    "action": "review_with_client",
                    "urgency": min(70, news.get("relevance_score", 50)),
                    "category": "opportunity",
                    "news_detail": news,
                })

        # Priority 3: Stage-specific guidance
        stage_rec = self._get_stage_guidance(stage, gaps, view)
        if stage_rec:
            recommendations.append(stage_rec)

        # Priority 4: Proactive suggestions based on view
        proactive = self._get_proactive_suggestions(view, gaps)
        recommendations.extend(proactive)

        # Sort by urgency
        recommendations.sort(key=lambda r: r.get("urgency", 0), reverse=True)

        # Limit to top 10
        return recommendations[:10]

    def _get_stage_guidance(self, stage: str, gaps: list[dict], view: dict) -> dict | None:
        """Stage-specific guidance for the current journey stage."""
        stage_guidance = {
            "ENGAGE": {
                "title": "Prioritize high-value leads and prepare briefs",
                "reason": "Focus on clients with highest opportunity score",
                "urgency": 60,
            },
            "DISCOVER": {
                "title": "Confirm client circumstances and profile",
                "reason": f"{len([g for g in gaps if g.get('type') in ['profile_incomplete', 'profile_missing']])} profile items need attention",
                "urgency": 70,
            },
            "RECOMMEND": {
                "title": "Generate suitable product shortlist",
                "reason": "Client profile ready for recommendations",
                "urgency": 65,
            },
            "ACT": {
                "title": "Review cart and prepare for submission",
                "reason": "Ensure suitability checks completed",
                "urgency": 75,
            },
            "APPROVALS": {
                "title": "Pending approvals require attention",
                "reason": "Workflow blocked until approval granted",
                "urgency": 80,
            },
            "SERVICE": {
                "title": "Monitor portfolio and rebalancing alerts",
                "reason": "Ongoing portfolio maintenance",
                "urgency": 50,
            },
        }

        guidance = stage_guidance.get(stage.upper())
        if guidance:
            return {
                "type": "STAGE_GUIDANCE",
                "title": guidance["title"],
                "reason": guidance["reason"],
                "action": f"continue_{stage.lower()}",
                "urgency": guidance["urgency"],
                "category": "guidance",
            }
        return None

    def _get_proactive_suggestions(self, view: dict, gaps: list[dict]) -> list[dict]:
        """Generate proactive suggestions based on client state."""
        suggestions = []

        # SAA breach suggestion
        saa_breaches = [row for row in view.get("saa", []) if row.get("breach")]
        if saa_breaches:
            suggestions.append({
                "type": "PROACTIVE",
                "title": f"{len(saa_breaches)} SAA bucket(s) breached - rebalancing recommended",
                "reason": ", ".join([f"{b['bucket']} at {b['actual_pct']}%" for b in saa_breaches[:2]]),
                "action": "suggest_rebalancing",
                "urgency": 65,
                "category": "portfolio_management",
            })

        # Goal progress
        goals = view.get("goals", [])
        on_track_goals = [g for g in goals if g.get("progress_pct", 0) >= 80]
        if on_track_goals:
            suggestions.append({
                "type": "PROACTIVE",
                "title": f"{len(on_track_goals)} goal(s) progressing well",
                "reason": "Consider discussing next financial objectives",
                "action": "schedule_goal_review",
                "urgency": 45,
                "category": "relationship",
            })

        # No recent interaction
        conversations = view.get("conversations", [])
        if not conversations or len(conversations) == 0:
            suggestions.append({
                "type": "PROACTIVE",
                "title": "No recent interactions recorded",
                "reason": "Consider scheduling check-in call",
                "action": "schedule_meeting",
                "urgency": 50,
                "category": "relationship",
            })

        return suggestions

    async def _calculate_completeness(self, client_id: UUID, view: dict) -> dict:
        """Calculate profile completeness percentage."""
        total_fields = 0
        complete_fields = 0

        # Investor profile fields
        investor = await self.db.get(JourneyInvestorProfile, client_id)
        if investor:
            fields = ["rpq_band", "cka_passed", "investor_status", "expiry_date"]
            for field in fields:
                total_fields += 1
                if getattr(investor, field, None):
                    complete_fields += 1

        # Financial profile fields
        financial = await self.db.get(JourneyFinancialProfile, client_id)
        if financial:
            fields = ["annual_income_band", "investable_assets_band", "investment_objective", "liquidity_need"]
            for field in fields:
                total_fields += 1
                if getattr(financial, field, None):
                    complete_fields += 1

        # Documents
        docs_stmt = select(JourneyDocument).where(JourneyDocument.client_id == client_id)
        docs_result = await self.db.execute(docs_stmt)
        documents = docs_result.scalars().all()

        total_fields += 1  # KYC expected
        if any(d.document_type == "KYC" for d in documents):
            complete_fields += 1

        # Goals
        goals_stmt = select(JourneyGoal).where(JourneyGoal.client_id == client_id)
        goals_result = await self.db.execute(goals_stmt)
        goals = goals_result.scalars().all()

        total_fields += 1  # At least one goal expected
        if goals:
            complete_fields += 1

        completeness_pct = (complete_fields / total_fields * 100) if total_fields > 0 else 0

        return {
            "total_fields": total_fields,
            "complete_fields": complete_fields,
            "completeness_pct": round(completeness_pct, 1),
            "status": "complete" if completeness_pct >= 90 else "partial" if completeness_pct >= 50 else "incomplete",
        }

    def _calculate_urgency(self, gaps: list[dict]) -> int:
        """Calculate overall urgency score (0-100) based on gaps."""
        if not gaps:
            return 0

        # Weight by severity
        high_count = sum(1 for g in gaps if g.get("severity") == "HIGH")
        medium_count = sum(1 for g in gaps if g.get("severity") == "MEDIUM")

        # Base score from counts
        urgency = min(100, (high_count * 30) + (medium_count * 10))

        # Boost if there are expired documents
        if any(g.get("type") == "document_expired" for g in gaps):
            urgency = min(100, urgency + 20)

        return urgency
