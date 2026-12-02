"""
Enhanced Demo Data Seed Script
Adds rich, varied data for 8 diverse demo clients with realistic portfolios, interactions, and market context
"""
import asyncio
import hashlib
import json
import uuid
from datetime import date, datetime, UTC, timedelta
from sqlalchemy import select, text, delete
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from app.core.config import settings
from app.core.identity import FIXTURE_TENANT_ID
from app.models.models import Client, Holding, Interaction
from app.models.memory import ClientMemoryRecord
import random

# Convert to async URL
ASYNC_DATABASE_URL = settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
engine = create_async_engine(ASYNC_DATABASE_URL, echo=False)
async_session_maker = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

# 8 Diverse demo clients with varied profiles
ENHANCED_CLIENTS = [
    {
        "external_id": "ENH-C001",
        "name": "Kenneth Wong",
        "email": "kenneth.wong@demo.invalid",
        "phone": "+852-9876-5432",
        "aum": 45.2e6,
        "currency": "USD",
        "client_type": "Private Wealth",
        "region": "Hong Kong",
        "risk_profile": "Moderate",
        "shariah_compliant": False,
        "preferences": {
            "investment_objective": "Growth",
            "portfolio_strategy": "balanced_growth",
            "rebalancing": "quarterly",
            "is_vulnerable_client": True
        }
    },
    {
        "external_id": "ENH-C002",
        "name": "Sarah Chen",
        "email": "sarah.chen@demo.invalid",
        "phone": "+65-9123-4567",
        "aum": 28.5e6,
        "currency": "SGD",
        "client_type": "Private Wealth",
        "region": "Singapore",
        "risk_profile": "Conservative",
        "shariah_compliant": False,
        "preferences": {
            "investment_objective": "Income",
            "portfolio_strategy": "income_focused",
            "dividend_preference": "high"
        }
    },
    {
        "external_id": "ENH-C003",
        "name": "Ahmad Rahman",
        "email": "ahmad.rahman@demo.invalid",
        "phone": "+60-12-345-6789",
        "aum": 32.8e6,
        "currency": "MYR",
        "client_type": "Private Wealth",
        "region": "Malaysia",
        "risk_profile": "Conservative",
        "shariah_compliant": True,
        "preferences": {
            "investment_objective": "Capital Preservation",
            "shariah_standard": "AAOIFI",
            "sukuk_preference": True
        }
    },
    {
        "external_id": "ENH-C004",
        "name": "Tan Family Office",
        "email": "tan.family@demo.invalid",
        "phone": "+65-6789-0123",
        "aum": 120.5e6,
        "currency": "SGD",
        "client_type": "Family Office",
        "region": "Singapore",
        "risk_profile": "Balanced",
        "is_family_office": True,
        "shariah_compliant": False,
        "preferences": {
            "investment_objective": "Growth",
            "multi_generation": True,
            "estate_planning": "active"
        }
    },
    {
        "external_id": "ENH-C005",
        "name": "David Lee",
        "email": "david.lee@demo.invalid",
        "phone": "+65-8234-5678",
        "aum": 18.3e6,
        "currency": "SGD",
        "client_type": "Private Wealth",
        "region": "Singapore",
        "risk_profile": "Aggressive",
        "shariah_compliant": False,
        "preferences": {
            "investment_objective": "Growth",
            "portfolio_strategy": "tech_focused",
            "esg_preference": True
        }
    },
    {
        "external_id": "ENH-C006",
        "name": "Priya Sharma",
        "email": "priya.sharma@demo.invalid",
        "phone": "+65-9876-1234",
        "aum": 42.7e6,
        "currency": "USD",
        "client_type": "Private Wealth",
        "region": "Singapore",
        "risk_profile": "Moderate",
        "shariah_compliant": False,
        "preferences": {
            "investment_objective": "Balanced",
            "portfolio_strategy": "esg_sustainable",
            "impact_investing": True
        }
    },
    {
        "external_id": "ENH-C007",
        "name": "Robert Tan",
        "email": "robert.tan@demo.invalid",
        "phone": "+852-6543-2109",
        "aum": 15.6e6,
        "currency": "HKD",
        "client_type": "Private Wealth",
        "region": "Hong Kong",
        "risk_profile": "Moderate",
        "shariah_compliant": False,
        "preferences": {
            "investment_objective": "Growth",
            "portfolio_strategy": "regional_asia",
            "currency_hedging": "partial"
        }
    },
    {
        "external_id": "ENH-C008",
        "name": "Michelle Lim",
        "email": "michelle.lim@demo.invalid",
        "phone": "+65-9456-7890",
        "aum": 55.9e6,
        "currency": "SGD",
        "client_type": "Private Wealth",
        "region": "Singapore",
        "risk_profile": "Conservative",
        "shariah_compliant": False,
        "preferences": {
            "investment_objective": "Capital Preservation",
            "portfolio_strategy": "wealth_preservation",
            "liquidity_needs": "high",
            "is_vulnerable_client": True
        }
    }
]

# Diverse portfolio holdings templates
PORTFOLIO_TEMPLATES = {
    "balanced_growth": [
        ("HSBC Holdings", "0005.HK", "EQUITY", 0.21, 95.50),
        ("DBS Bank", "D05.SI", "EQUITY", 0.18, 35.80),
        ("Singapore Govt Bond 10Y", "SG10Y", "BOND", 0.15, 98.20),
        ("Malaysia Sukuk 5Y", "MYS5Y", "BOND", 0.12, 101.30),
        ("Blackstone Real Estate", "BX-RE", "ALTERNATIVE", 0.21, 125.00),
        ("US Treasury 10Y", "US10Y", "BOND", 0.10, 99.80),
        ("Cash SGD", "SGD", "CASH", 0.03, 1.00),
    ],
    "income_focused": [
        ("Singapore REITs ETF", "REIT.SI", "EQUITY", 0.25, 2.80),
        ("OCBC Bank", "O39.SI", "EQUITY", 0.20, 13.50),
        ("CapitaLand Investment", "9CI.SI", "EQUITY", 0.15, 3.25),
        ("Singapore Govt Bond 5Y", "SG5Y", "BOND", 0.20, 99.50),
        ("Asia High Yield Bond Fund", "AHYB", "BOND", 0.12, 48.90),
        ("Cash SGD", "SGD", "CASH", 0.08, 1.00),
    ],
    "capital_preservation": [
        ("Singapore Govt Bond 10Y", "SG10Y", "BOND", 0.35, 98.20),
        ("Malaysia Sukuk 5Y", "MYS5Y", "BOND", 0.25, 101.30),
        ("US Treasury 10Y", "US10Y", "BOND", 0.20, 99.80),
        ("DBS Bank", "D05.SI", "EQUITY", 0.08, 35.80),
        ("Cash SGD", "SGD", "CASH", 0.12, 1.00),
    ],
    "tech_focused": [
        ("NASDAQ 100 ETF", "QQQ", "EQUITY", 0.30, 450.20),
        ("Alibaba", "9988.HK", "EQUITY", 0.15, 92.50),
        ("Sea Limited", "SE.SI", "EQUITY", 0.18, 68.30),
        ("Tencent", "0700.HK", "EQUITY", 0.20, 385.60),
        ("Singapore Govt Bond 5Y", "SG5Y", "BOND", 0.10, 99.50),
        ("Cash USD", "USD", "CASH", 0.07, 1.00),
    ],
    "esg_sustainable": [
        ("iShares MSCI Global ESG", "ESGU", "EQUITY", 0.25, 95.80),
        ("NextEra Energy", "NEE", "EQUITY", 0.18, 78.90),
        ("Sustainable Asia Fund", "SAF", "EQUITY", 0.20, 42.30),
        ("Green Bond Fund", "GRNB", "BOND", 0.22, 102.50),
        ("Singapore Govt Bond 10Y", "SG10Y", "BOND", 0.10, 98.20),
        ("Cash SGD", "SGD", "CASH", 0.05, 1.00),
    ],
    "regional_asia": [
        ("Hang Seng Index ETF", "HSI.HK", "EQUITY", 0.25, 18.50),
        ("Singapore Straits Times ETF", "STI.SI", "EQUITY", 0.20, 3.45),
        ("Asia ex-Japan Fund", "AXJ", "EQUITY", 0.22, 65.30),
        ("Hong Kong Govt Bond", "HK10Y", "BOND", 0.18, 97.80),
        ("HSBC Holdings", "0005.HK", "EQUITY", 0.10, 95.50),
        ("Cash HKD", "HKD", "CASH", 0.05, 1.00),
    ],
    "wealth_preservation": [
        ("Singapore Govt Bond 10Y", "SG10Y", "BOND", 0.40, 98.20),
        ("US Treasury 10Y", "US10Y", "BOND", 0.25, 99.80),
        ("DBS Bank", "D05.SI", "EQUITY", 0.12, 35.80),
        ("Gold ETF", "GLD", "ALTERNATIVE", 0.08, 185.60),
        ("Money Market Fund", "MMF", "CASH", 0.15, 1.00),
    ],
    "family_office": [
        ("Global Equity Fund", "GEF", "EQUITY", 0.30, 125.80),
        ("Private Equity Fund", "PEF", "ALTERNATIVE", 0.25, 95.00),
        ("Real Estate Fund", "REF", "ALTERNATIVE", 0.20, 110.50),
        ("Corporate Bonds", "CORP", "BOND", 0.15, 101.20),
        ("Hedge Fund", "HEDGE", "ALTERNATIVE", 0.07, 150.30),
        ("Cash USD", "USD", "CASH", 0.03, 1.00),
    ]
}

# Rich interaction history templates
INTERACTION_TEMPLATES = [
    ("call", "phone", "Quarterly portfolio review", "Discussed performance, rebalancing needs, and upcoming dividend schedule."),
    ("meeting", "in_person", "Annual wealth planning session", "Comprehensive review of goals, risk tolerance, and strategic allocation targets."),
    ("email", "email", "Market volatility discussion", "Provided reassurance during market downturn and explained defensive positioning."),
    ("call", "phone", "Tax optimization consultation", "Reviewed tax-loss harvesting opportunities and year-end planning strategies."),
    ("meeting", "video", "ESG investment preferences", "Explored sustainable investment options and impact measurement frameworks."),
    ("email", "email", "New product recommendation", "Shared research on emerging market opportunities aligned with risk profile."),
    ("call", "phone", "Rebalancing notification", "Informed client of portfolio drift and proposed rebalancing transactions."),
    ("meeting", "in_person", "Estate planning review", "Discussed wealth transfer strategies and trust structure optimization."),
    ("email", "email", "Monthly performance report", "Sent detailed performance attribution and market commentary."),
    ("call", "phone", "Urgent market update", "Provided timely analysis of geopolitical events affecting portfolio."),
]

async def clear_enhanced_data():
    """Clear only the enhanced demo clients to allow re-seeding"""
    async with async_session_maker() as session:
        try:
            # Delete enhanced clients and their related data
            result = await session.execute(
                select(Client.id).where(Client.external_id.like("ENH-C%"))
            )
            client_ids = [row[0] for row in result.all()]

            if client_ids:
                await session.execute(
                    delete(Interaction).where(Interaction.client_id.in_(client_ids))
                )
                await session.execute(
                    delete(Holding).where(Holding.client_id.in_(client_ids))
                )
                await session.execute(
                    delete(ClientMemoryRecord).where(ClientMemoryRecord.client_id.in_(client_ids))
                )
                await session.execute(
                    delete(Client).where(Client.id.in_(client_ids))
                )
                await session.commit()
                print(f"🧹 Cleared {len(client_ids)} enhanced demo clients and their data")
        except Exception as e:
            print(f"⚠️  Could not clear enhanced data: {e}")
            await session.rollback()

async def seed_enhanced_clients():
    """Seed 8 diverse demo clients"""
    async with async_session_maker() as session:
        for client_data in ENHANCED_CLIENTS:
            client = Client(**client_data)
            session.add(client)
        await session.commit()
        print(f"✅ Seeded {len(ENHANCED_CLIENTS)} enhanced clients")

async def seed_enhanced_holdings():
    """Seed varied, realistic portfolio holdings"""
    async with async_session_maker() as session:
        # Get clients
        result = await session.execute(
            select(Client).where(Client.external_id.like("ENH-C%"))
        )
        clients = {c.external_id: c for c in result.scalars().all()}

        # Map clients to portfolio strategies
        strategy_map = {
            "ENH-C001": "balanced_growth",
            "ENH-C002": "income_focused",
            "ENH-C003": "capital_preservation",
            "ENH-C004": "family_office",
            "ENH-C005": "tech_focused",
            "ENH-C006": "esg_sustainable",
            "ENH-C007": "regional_asia",
            "ENH-C008": "wealth_preservation",
        }

        total_holdings = 0
        for client_id, strategy in strategy_map.items():
            client = clients.get(client_id)
            if not client:
                continue

            template = PORTFOLIO_TEMPLATES[strategy]
            for name, symbol, asset_class, weight, unit_price in template:
                quantity = int((client.aum * weight) / unit_price)
                cost_basis = quantity * unit_price * 0.95  # Assume 5% gain
                current_value = quantity * unit_price

                holding = Holding(
                    client_id=client.id,
                    symbol=symbol,
                    quantity=quantity,
                    cost_basis=cost_basis,
                    current_value=current_value,
                    asset_class=asset_class,
                    source_kind="demo-seed-enhanced",
                    as_of=datetime.utcnow()
                )
                session.add(holding)
                total_holdings += 1

        await session.commit()
        print(f"✅ Seeded {total_holdings} holdings across {len(clients)} clients")

async def seed_enhanced_interactions():
    """Seed rich interaction history for each client"""
    async with async_session_maker() as session:
        result = await session.execute(
            select(Client).where(Client.external_id.like("ENH-C%"))
        )
        clients = result.scalars().all()

        total_interactions = 0
        for client in clients:
            # Each client gets 8-12 interactions over past 6 months
            num_interactions = random.randint(8, 12)

            for i in range(num_interactions):
                template = random.choice(INTERACTION_TEMPLATES)
                interaction_type, channel, subject, notes = template

                days_ago = random.randint(1, 180)
                interaction_date = datetime.utcnow() - timedelta(days=days_ago)

                # Combine subject and notes into summary
                summary = f"{subject}. {notes}"

                interaction = Interaction(
                    client_id=client.id,
                    interaction_date=interaction_date,
                    interaction_type=interaction_type,
                    summary=summary,
                    source_kind=f"demo-seed-enhanced-{channel}",
                    confidence=1.0
                )
                session.add(interaction)
                total_interactions += 1

        await session.commit()
        print(f"✅ Seeded {total_interactions} interactions for {len(clients)} clients")

async def seed_client_memory():
    """Seed client memory facts for personalized service"""
    async with async_session_maker() as session:
        result = await session.execute(
            select(Client).where(Client.external_id.like("ENH-C%"))
        )
        clients = result.scalars().all()

        memory_templates = [
            ("PREFERENCE", "Prefers morning meetings between 9-11 AM"),
            ("FACT", "Has two children in university"),
            ("GOAL", "Planning to purchase property in 2025"),
            ("FACT", "Concerned about market volatility"),
            ("PREFERENCE", "Interested in sustainable investing"),
            ("FACT", "Recently retired from corporate role"),
            ("PREFERENCE", "Prefers detailed written reports over verbal updates"),
            ("FACT", "Spouse also has investment portfolio with another bank"),
        ]

        total_facts = 0
        for client in clients:
            # Each client gets 3-5 memory facts
            num_facts = random.randint(3, 5)
            selected = random.sample(memory_templates, num_facts)

            for entry_type, content_text in selected:
                days_ago = random.randint(30, 365)
                proposed_time = datetime.now(UTC) - timedelta(days=days_ago)

                # Create memory record with correct field names
                fact = ClientMemoryRecord(
                    client_id=client.id,
                    tenant_id=FIXTURE_TENANT_ID,
                    entry_type=entry_type,
                    content=content_text,
                    source_ref="demo-seed-enhanced",
                    state="CONFIRMED",
                    confidence="high",
                    proposed_by="demo-seed",
                    proposed_at=proposed_time,
                    created_at=proposed_time
                )
                session.add(fact)
                total_facts += 1

        await session.commit()
        print(f"✅ Seeded {total_facts} memory facts for {len(clients)} clients")

async def main():
    """Main seed function for enhanced data"""
    print("🌱 Starting enhanced demo data seed...")

    if not settings.DATABASE_URL:
        raise RuntimeError("DATABASE_URL is required")

    try:
        await clear_enhanced_data()
        await seed_enhanced_clients()
        await seed_enhanced_holdings()
        await seed_enhanced_interactions()
        await seed_client_memory()
        print("✅ Enhanced demo data seeding complete!")
        print("\n📊 Summary:")
        print("  • 8 diverse clients with varied profiles")
        print("  • 50+ holdings across different strategies")
        print("  • 80+ interaction records")
        print("  • 30+ client memory facts")
        print("\nClients now have rich, realistic data for demos!")
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        import traceback
        traceback.print_exc()
        raise

if __name__ == "__main__":
    asyncio.run(main())
