"""Unit tests for Copilot Intelligence Service.

Tests cover:
- Client gap analysis (documents, profile, goals)
- News matching and relevance scoring
- Recommendation generation
- Completeness calculation
- Urgency scoring
"""
import pytest
from datetime import date, timedelta, datetime, UTC
from uuid import uuid4

from app.services.copilot.intelligence import CopilotIntelligence
from app.models.client_data import DemoClient, ClientPortfolioHolding
from app.models.journey import (
    JourneyInvestorProfile,
    JourneyFinancialProfile,
    JourneyDocument,
    JourneyGoal,
)


@pytest.mark.asyncio
async def test_gap_analysis_identifies_expired_rpq(db_session):
    """Test that expired RPQ is flagged as HIGH severity gap."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)

    # Create investor profile with expired RPQ
    expired_date = date.today() - timedelta(days=10)
    investor = JourneyInvestorProfile(
        client_id=client_id,
        rpq_band="Moderate",
        expiry_date=expired_date,
        cka_passed=True,
    )
    db_session.add(investor)
    await db_session.commit()

    intel = CopilotIntelligence(db_session)
    gaps = await intel.get_client_gaps(client_id)

    # Should identify expired RPQ as HIGH severity
    expired_gaps = [g for g in gaps if g["type"] == "document_expired" and "RPQ" in g["description"]]
    assert len(expired_gaps) == 1
    assert expired_gaps[0]["severity"] == "HIGH"
    assert expired_gaps[0]["urgency"] >= 90


@pytest.mark.asyncio
async def test_gap_analysis_identifies_expiring_rpq(db_session):
    """Test that RPQ expiring soon is flagged as HIGH/MEDIUM severity."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)

    # Create investor profile with RPQ expiring in 5 days
    expiring_date = date.today() + timedelta(days=5)
    investor = JourneyInvestorProfile(
        client_id=client_id,
        rpq_band="Moderate",
        expiry_date=expiring_date,
        cka_passed=True,
    )
    db_session.add(investor)
    await db_session.commit()

    intel = CopilotIntelligence(db_session)
    gaps = await intel.get_client_gaps(client_id)

    # Should identify expiring RPQ as HIGH severity (< 10 days)
    expiring_gaps = [g for g in gaps if g["type"] == "document_expiring" and "RPQ" in g["description"]]
    assert len(expiring_gaps) == 1
    assert expiring_gaps[0]["severity"] == "HIGH"
    assert expiring_gaps[0]["urgency"] >= 80


@pytest.mark.asyncio
async def test_gap_analysis_identifies_missing_cka(db_session):
    """Test that missing CKA is flagged as MEDIUM severity gap."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)

    # Create investor profile without CKA
    investor = JourneyInvestorProfile(
        client_id=client_id,
        rpq_band="Moderate",
        expiry_date=date.today() + timedelta(days=100),
        cka_passed=False,  # CKA not passed
    )
    db_session.add(investor)
    await db_session.commit()

    intel = CopilotIntelligence(db_session)
    gaps = await intel.get_client_gaps(client_id)

    # Should identify missing CKA
    cka_gaps = [g for g in gaps if "CKA" in g["description"]]
    assert len(cka_gaps) == 1
    assert cka_gaps[0]["severity"] == "MEDIUM"
    assert cka_gaps[0]["action"] == "complete_cka"


@pytest.mark.asyncio
async def test_gap_analysis_flags_vulnerable_client(db_session):
    """Test that vulnerable client flag creates HIGH severity alert."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)

    # Create investor profile with vulnerable flag
    investor = JourneyInvestorProfile(
        client_id=client_id,
        rpq_band="Moderate",
        expiry_date=date.today() + timedelta(days=100),
        cka_passed=True,
        vulnerable=True,  # Vulnerable client
    )
    db_session.add(investor)
    await db_session.commit()

    intel = CopilotIntelligence(db_session)
    gaps = await intel.get_client_gaps(client_id)

    # Should flag vulnerable client
    vuln_gaps = [g for g in gaps if g["type"] == "compliance_alert"]
    assert len(vuln_gaps) == 1
    assert vuln_gaps[0]["severity"] == "HIGH"
    assert "Vulnerable" in vuln_gaps[0]["description"]


@pytest.mark.asyncio
async def test_gap_analysis_identifies_missing_kyc(db_session):
    """Test that missing KYC document is flagged as HIGH severity."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)

    # Create profiles but no KYC document
    investor = JourneyInvestorProfile(
        client_id=client_id,
        rpq_band="Moderate",
        expiry_date=date.today() + timedelta(days=100),
        cka_passed=True,
    )
    db_session.add(investor)
    await db_session.commit()

    intel = CopilotIntelligence(db_session)
    gaps = await intel.get_client_gaps(client_id)

    # Should identify missing KYC
    kyc_gaps = [g for g in gaps if "KYC" in g["description"] and g["type"] == "document_missing"]
    assert len(kyc_gaps) == 1
    assert kyc_gaps[0]["severity"] == "HIGH"
    assert kyc_gaps[0]["urgency"] >= 85


@pytest.mark.asyncio
async def test_gap_analysis_identifies_missing_goals(db_session):
    """Test that missing financial goals is flagged as LOW severity."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)

    # Create profiles but no goals
    investor = JourneyInvestorProfile(
        client_id=client_id,
        rpq_band="Moderate",
        expiry_date=date.today() + timedelta(days=100),
        cka_passed=True,
    )
    financial = JourneyFinancialProfile(
        client_id=client_id,
        investment_objective="Growth",
    )
    db_session.add(investor)
    db_session.add(financial)
    await db_session.commit()

    intel = CopilotIntelligence(db_session)
    gaps = await intel.get_client_gaps(client_id)

    # Should identify missing goals as LOW severity
    goal_gaps = [g for g in gaps if g["type"] == "goals_missing"]
    assert len(goal_gaps) == 1
    assert goal_gaps[0]["severity"] == "LOW"
    assert goal_gaps[0]["urgency"] < 50


@pytest.mark.asyncio
async def test_news_matching_scores_direct_holding(db_session):
    """Test that news mentioning client holdings gets high relevance score."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)

    # Add holdings
    holding = ClientPortfolioHolding(
        client_id=client_id,
        asset_name="AAPL",
        quantity=100,
        cost_basis=150.0,
        current_value=18000.0,
    )
    db_session.add(holding)
    await db_session.commit()

    # News about AAPL
    news_items = [
        {
            "id": "1",
            "title": "Apple announces new product",
            "content": "Apple Inc. releases new iPhone",
            "symbols": ["AAPL"],
            "source": "Test",
            "timestamp": datetime.now(UTC).isoformat(),
        }
    ]

    intel = CopilotIntelligence(db_session)
    matched = await intel.match_news_to_client(client_id, news_items)

    # Should have high relevance score for direct holding
    assert len(matched) == 1
    assert matched[0]["relevance_score"] >= 60
    assert "AAPL" in matched[0]["relevance_reasons"][0]


@pytest.mark.asyncio
async def test_news_matching_scores_shariah_relevance(db_session):
    """Test that Shariah news gets bonus for Shariah-compliant clients."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Ahmad",
        lastname="Rahman",
        email="ahmad@example.com",
        country="Malaysia",
        shariah_compliant=True,
    )
    db_session.add(client)
    await db_session.commit()

    # Shariah-related news
    news_items = [
        {
            "id": "1",
            "title": "New SHARIAH compliant sukuk issued",
            "content": "Islamic bond offering",
            "source": "Test",
            "timestamp": datetime.now(UTC).isoformat(),
        }
    ]

    intel = CopilotIntelligence(db_session)
    matched = await intel.match_news_to_client(client_id, news_items)

    # Should match with Shariah bonus
    assert len(matched) == 1
    assert matched[0]["relevance_score"] >= 25
    assert any("Shariah" in reason for reason in matched[0]["relevance_reasons"])


@pytest.mark.asyncio
async def test_news_matching_filters_irrelevant(db_session):
    """Test that irrelevant news is filtered out."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)
    await db_session.commit()

    # Completely irrelevant news
    news_items = [
        {
            "id": "1",
            "title": "Weather forecast for tomorrow",
            "content": "It will rain",
            "source": "Test",
            "timestamp": datetime.now(UTC).isoformat(),
        }
    ]

    intel = CopilotIntelligence(db_session)
    matched = await intel.match_news_to_client(client_id, news_items)

    # Should filter out irrelevant news (relevance_score < 20)
    assert len(matched) == 0


@pytest.mark.asyncio
async def test_recommendation_generation_prioritizes_urgent(db_session):
    """Test that urgent gaps become top recommendations."""
    gaps = [
        {
            "type": "document_expired",
            "severity": "HIGH",
            "description": "RPQ expired",
            "action": "schedule_rpq",
            "urgency": 95,
        },
        {
            "type": "profile_incomplete",
            "severity": "MEDIUM",
            "description": "Missing objective",
            "action": "confirm_objective",
            "urgency": 60,
        },
    ]

    relevant_news = []
    view = {"name": "Test Client", "saa": [], "goals": [], "conversations": []}

    intel = CopilotIntelligence(db_session)
    recommendations = await intel.generate_recommendations(
        uuid4(), "DISCOVER", gaps, relevant_news, view
    )

    # Urgent gaps should be first
    assert len(recommendations) > 0
    assert recommendations[0]["type"] == "URGENT_ACTION"
    assert recommendations[0]["urgency"] >= 90


@pytest.mark.asyncio
async def test_completeness_calculation(db_session):
    """Test profile completeness percentage calculation."""
    client_id = uuid4()
    client = DemoClient(
        id=client_id,
        firstname="Test",
        lastname="Client",
        email="test@example.com",
        country="Singapore",
    )
    db_session.add(client)

    # Create partial profile
    investor = JourneyInvestorProfile(
        client_id=client_id,
        rpq_band="Moderate",
        expiry_date=date.today() + timedelta(days=100),
        cka_passed=True,
        investor_status="ACCREDITED",
    )
    financial = JourneyFinancialProfile(
        client_id=client_id,
        investment_objective="Growth",
        annual_income_band="1M-5M",
    )
    db_session.add(investor)
    db_session.add(financial)
    await db_session.commit()

    intel = CopilotIntelligence(db_session)
    completeness = await intel._calculate_completeness(client_id, {})

    # Should calculate percentage
    assert 0 <= completeness["completeness_pct"] <= 100
    assert completeness["complete_fields"] <= completeness["total_fields"]
    assert completeness["status"] in ["complete", "partial", "incomplete"]


@pytest.mark.asyncio
async def test_urgency_scoring_weights_severity(db_session):
    """Test that urgency score weights HIGH severity gaps appropriately."""
    # Multiple HIGH severity gaps
    high_gaps = [
        {"severity": "HIGH", "type": "document_expired", "urgency": 95},
        {"severity": "HIGH", "type": "document_expired", "urgency": 90},
    ]

    # Multiple MEDIUM severity gaps
    medium_gaps = [
        {"severity": "MEDIUM", "type": "profile_incomplete", "urgency": 60},
        {"severity": "MEDIUM", "type": "profile_incomplete", "urgency": 55},
    ]

    intel = CopilotIntelligence(db_session)
    high_urgency = intel._calculate_urgency(high_gaps)
    medium_urgency = intel._calculate_urgency(medium_gaps)

    # HIGH severity should result in higher urgency score
    assert high_urgency > medium_urgency
    assert high_urgency >= 60  # At least 2 * 30
    assert 0 <= medium_urgency <= 100


@pytest.mark.asyncio
async def test_stage_guidance_varies_by_stage(db_session):
    """Test that stage guidance is specific to journey stage."""
    intel = CopilotIntelligence(db_session)

    engage_guidance = intel._get_stage_guidance("ENGAGE", [], {})
    discover_guidance = intel._get_stage_guidance("DISCOVER", [], {})
    act_guidance = intel._get_stage_guidance("ACT", [], {})

    # Each stage should have different guidance
    assert engage_guidance is not None
    assert discover_guidance is not None
    assert act_guidance is not None

    assert engage_guidance["title"] != discover_guidance["title"]
    assert discover_guidance["title"] != act_guidance["title"]

    # All should have required fields
    for guidance in [engage_guidance, discover_guidance, act_guidance]:
        assert "title" in guidance
        assert "reason" in guidance
        assert "urgency" in guidance
        assert guidance["type"] == "STAGE_GUIDANCE"


def test_news_matching_without_database():
    """Test news matching logic without database (unit test for scoring logic)."""
    # This is a pure unit test - doesn't need async or database
    # Testing the scoring algorithm directly would require exposing internal methods
    # or creating a mock session. For now, this is a placeholder for future refinement.
    pass
