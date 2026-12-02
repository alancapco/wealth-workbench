"""
Seed Enhanced Demo Clients into demo_clients table
This is the table used by the journey system
"""
import asyncio
from datetime import datetime, UTC
from sqlalchemy import delete, text
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from app.core.config import settings
from app.models.client_data import DemoClient

# Convert to async URL
ASYNC_DATABASE_URL = settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
engine = create_async_engine(ASYNC_DATABASE_URL, echo=False)
async_session_maker = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

# 8 Enhanced demo clients for demo_clients table
ENHANCED_DEMO_CLIENTS = [
    {
        "firstname": "Kenneth",
        "lastname": "Wong",
        "email": "kenneth.wong@capcodemo.com",
        "phone": "+852-9876-5432",
        "city": "Hong Kong",
        "country": "Hong Kong",
        "ethnicity": "Chinese",
        "language_preference": "English",
        "aum_usd_millions": 45.2,
        "client_segment": "UHNW",
        "risk_profile": "Moderate",
        "portfolio_type": "Balanced Growth",
        "shariah_compliant": False,
        "tag": "enhanced-demo",
        "is_active": True,
    },
    {
        "firstname": "Sarah",
        "lastname": "Chen",
        "email": "sarah.chen@capcodemo.com",
        "phone": "+65-9123-4567",
        "city": "Singapore",
        "country": "Singapore",
        "ethnicity": "Chinese",
        "language_preference": "English",
        "aum_usd_millions": 28.5,
        "client_segment": "HNW",
        "risk_profile": "Conservative",
        "portfolio_type": "Income Focused",
        "shariah_compliant": False,
        "tag": "enhanced-demo",
        "is_active": True,
    },
    {
        "firstname": "Ahmad",
        "lastname": "Rahman",
        "email": "ahmad.rahman@capcodemo.com",
        "phone": "+60-12-345-6789",
        "city": "Kuala Lumpur",
        "country": "Malaysia",
        "ethnicity": "Malay",
        "religion": "Islam",
        "language_preference": "English",
        "aum_usd_millions": 32.8,
        "client_segment": "HNW",
        "risk_profile": "Conservative",
        "portfolio_type": "Shariah Capital Preservation",
        "shariah_compliant": True,
        "tag": "enhanced-demo",
        "is_active": True,
    },
    {
        "firstname": "Tan",
        "lastname": "Family Office",
        "email": "office@tanfamilyoffice.capcodemo.com",
        "phone": "+65-6789-0123",
        "city": "Singapore",
        "country": "Singapore",
        "ethnicity": "Chinese",
        "language_preference": "English",
        "aum_usd_millions": 120.5,
        "client_segment": "UHNW",
        "risk_profile": "Balanced",
        "portfolio_type": "Multi-Asset Family Office",
        "shariah_compliant": False,
        "family_office_name": "Tan Family Office Pte Ltd",
        "family_role": "Principal",
        "tag": "enhanced-demo",
        "is_active": True,
    },
    {
        "firstname": "David",
        "lastname": "Lee",
        "email": "david.lee@capcodemo.com",
        "phone": "+65-8234-5678",
        "city": "Singapore",
        "country": "Singapore",
        "ethnicity": "Chinese",
        "language_preference": "English",
        "aum_usd_millions": 18.3,
        "client_segment": "HNW",
        "risk_profile": "Aggressive",
        "portfolio_type": "Tech-Focused Growth",
        "shariah_compliant": False,
        "tag": "enhanced-demo",
        "is_active": True,
    },
    {
        "firstname": "Priya",
        "lastname": "Sharma",
        "email": "priya.sharma@capcodemo.com",
        "phone": "+65-9876-1234",
        "city": "Singapore",
        "country": "Singapore",
        "ethnicity": "Indian",
        "language_preference": "English",
        "aum_usd_millions": 42.7,
        "client_segment": "UHNW",
        "risk_profile": "Moderate",
        "portfolio_type": "ESG Sustainable",
        "shariah_compliant": False,
        "tag": "enhanced-demo",
        "is_active": True,
    },
    {
        "firstname": "Robert",
        "lastname": "Tan",
        "email": "robert.tan@capcodemo.com",
        "phone": "+852-6543-2109",
        "city": "Hong Kong",
        "country": "Hong Kong",
        "ethnicity": "Chinese",
        "language_preference": "English",
        "aum_usd_millions": 15.6,
        "client_segment": "HNW",
        "risk_profile": "Moderate",
        "portfolio_type": "Regional Asia",
        "shariah_compliant": False,
        "tag": "enhanced-demo",
        "is_active": True,
    },
    {
        "firstname": "Michelle",
        "lastname": "Lim",
        "email": "michelle.lim@capcodemo.com",
        "phone": "+65-9456-7890",
        "city": "Singapore",
        "country": "Singapore",
        "ethnicity": "Chinese",
        "language_preference": "English",
        "aum_usd_millions": 55.9,
        "client_segment": "UHNW",
        "risk_profile": "Conservative",
        "portfolio_type": "Wealth Preservation",
        "shariah_compliant": False,
        "tag": "enhanced-demo",
        "is_active": True,
    }
]

async def clear_demo_clients():
    """Clear all demo_clients and related journey data using TRUNCATE CASCADE"""
    async with async_session_maker() as session:
        try:
            # Use TRUNCATE CASCADE to delete demo_clients and all foreign key references
            await session.execute(text("TRUNCATE TABLE demo_clients RESTART IDENTITY CASCADE"))
            await session.commit()
            print("🧹 Cleared all demo_clients and related journey data (TRUNCATE CASCADE)")
        except Exception as e:
            print(f"⚠️  Could not clear demo_clients: {e}")
            await session.rollback()
            raise

async def seed_demo_clients():
    """Seed enhanced clients into demo_clients table"""
    async with async_session_maker() as session:
        for client_data in ENHANCED_DEMO_CLIENTS:
            client = DemoClient(**client_data)
            session.add(client)
        await session.commit()
        print(f"✅ Seeded {len(ENHANCED_DEMO_CLIENTS)} enhanced demo clients")

async def seed_journey_profiles():
    """Seed journey profiles for the demo clients"""
    from app.models.client_data import DemoClient
    from app.models.journey import JourneyInvestorProfile, JourneyFinancialProfile
    from sqlalchemy import select
    from datetime import date, timedelta

    async with async_session_maker() as session:
        try:
            # Get all demo clients
            result = await session.execute(select(DemoClient))
            clients = result.scalars().all()

            for idx, client in enumerate(clients):
                # Create investor profile (RPQ, risk assessment)
                expiry = date.today() + timedelta(days=180) if idx % 3 != 0 else date.today() - timedelta(days=5)
                vulnerable = idx % 4 == 0

                profile = JourneyInvestorProfile(
                    client_id=client.id,
                    rpq_band=client.risk_profile or "Moderate",
                    rpq_score=70 - (idx * 5),
                    rpq_answers={"source": "ENHANCED_DEMO_DATA"},
                    cka_passed=not (idx % 6 == 0),
                    car_status="CURRENT",
                    investor_status="ACCREDITED" if (client.aum_usd_millions or 0) >= 20 else "RETAIL",
                    accreditation_evidence="enhanced-demo" if (client.aum_usd_millions or 0) >= 20 else None,
                    expiry_date=expiry,
                    vulnerable=vulnerable,
                    high_risk_segment=(idx % 5 == 0),
                    cross_border_restricted=False,
                )
                session.add(profile)

                # Create financial profile
                fin_profile = JourneyFinancialProfile(
                    client_id=client.id,
                    annual_income_band="1M-5M" if (client.aum_usd_millions or 0) >= 30 else "500K-1M",
                    investable_assets_band="10M+" if (client.aum_usd_millions or 0) >= 50 else "5M-10M",
                    liquidity_need="MEDIUM",
                    investment_objective=client.portfolio_type or "Growth",
                    version=1,
                )
                session.add(fin_profile)

            await session.commit()
            print(f"✅ Seeded journey profiles for {len(clients)} clients")
        except Exception as e:
            print(f"⚠️  Could not seed journey profiles: {e}")
            await session.rollback()
            raise

async def seed_portfolio_holdings():
    """Seed portfolio holdings for demo clients"""
    from app.models.client_data import DemoClient, ClientPortfolioHolding
    from sqlalchemy import select
    from datetime import date
    import random

    # Portfolio templates matching enhanced client strategies
    holdings_templates = {
        "Balanced Growth": [
            ("HSBC Holdings", "0005.HK", "EQUITY", 0.21),
            ("DBS Bank", "D05.SI", "EQUITY", 0.18),
            ("Singapore Govt Bond 10Y", "SG10Y", "FIXED_INCOME", 0.15),
            ("Blackstone Real Estate", "BX-RE", "ALTERNATIVE", 0.21),
            ("US Treasury 10Y", "US10Y", "FIXED_INCOME", 0.10),
            ("Cash", "CASH", "CASH", 0.15),
        ],
        "Income Focused": [
            ("Singapore REITs ETF", "REIT.SI", "EQUITY", 0.25),
            ("OCBC Bank", "O39.SI", "EQUITY", 0.20),
            ("Singapore Govt Bond 5Y", "SG5Y", "FIXED_INCOME", 0.30),
            ("Asia High Yield Bond", "AHYB", "FIXED_INCOME", 0.17),
            ("Cash", "CASH", "CASH", 0.08),
        ],
        "Shariah Capital Preservation": [
            ("Malaysia Sukuk 5Y", "MYS5Y", "FIXED_INCOME", 0.40),
            ("Singapore Govt Bond", "SG10Y", "FIXED_INCOME", 0.25),
            ("Shariah Gold ETF", "SGLD", "ALTERNATIVE", 0.15),
            ("Islamic Bank Shares", "CIMB.KL", "EQUITY", 0.12),
            ("Cash", "CASH", "CASH", 0.08),
        ],
        "Multi-Asset Family Office": [
            ("Global Equity Fund", "GEF", "EQUITY", 0.30),
            ("Private Equity", "PE-FUND", "ALTERNATIVE", 0.25),
            ("Real Estate Fund", "RE-FUND", "ALTERNATIVE", 0.20),
            ("Corporate Bonds", "CORP", "FIXED_INCOME", 0.15),
            ("Hedge Fund", "HF", "ALTERNATIVE", 0.07),
            ("Cash", "CASH", "CASH", 0.03),
        ],
        "Tech-Focused Growth": [
            ("NASDAQ 100 ETF", "QQQ", "EQUITY", 0.30),
            ("Alibaba", "9988.HK", "EQUITY", 0.15),
            ("Sea Limited", "SE", "EQUITY", 0.18),
            ("Tencent", "0700.HK", "EQUITY", 0.20),
            ("Tech Bonds", "TECH", "FIXED_INCOME", 0.10),
            ("Cash", "CASH", "CASH", 0.07),
        ],
        "ESG Sustainable": [
            ("MSCI Global ESG", "ESGU", "EQUITY", 0.25),
            ("NextEra Energy", "NEE", "EQUITY", 0.18),
            ("Sustainable Asia Fund", "SAF", "EQUITY", 0.20),
            ("Green Bond Fund", "GRNB", "FIXED_INCOME", 0.22),
            ("Singapore Govt Bond", "SG10Y", "FIXED_INCOME", 0.10),
            ("Cash", "CASH", "CASH", 0.05),
        ],
        "Regional Asia": [
            ("Hang Seng Index ETF", "HSI.HK", "EQUITY", 0.25),
            ("Singapore STI ETF", "STI.SI", "EQUITY", 0.20),
            ("Asia ex-Japan Fund", "AXJ", "EQUITY", 0.22),
            ("Hong Kong Govt Bond", "HK10Y", "FIXED_INCOME", 0.18),
            ("HSBC Holdings", "0005.HK", "EQUITY", 0.10),
            ("Cash", "CASH", "CASH", 0.05),
        ],
        "Wealth Preservation": [
            ("Singapore Govt Bond", "SG10Y", "FIXED_INCOME", 0.40),
            ("US Treasury 10Y", "US10Y", "FIXED_INCOME", 0.25),
            ("DBS Bank", "D05.SI", "EQUITY", 0.12),
            ("Gold ETF", "GLD", "ALTERNATIVE", 0.08),
            ("Money Market Fund", "MMF", "CASH", 0.15),
        ],
    }

    async with async_session_maker() as session:
        try:
            result = await session.execute(select(DemoClient))
            clients = result.scalars().all()

            total_holdings = 0
            for client in clients:
                # Get holdings template for this client's portfolio type
                template = holdings_templates.get(client.portfolio_type, holdings_templates["Balanced Growth"])

                for asset_name, symbol, asset_class, weight in template:
                    # Calculate values in millions
                    value_usd_millions = client.aum_usd_millions * weight
                    allocation_pct = weight * 100
                    unrealized_gain_pct = random.uniform(-5, 15)  # Random gains/losses

                    holding = ClientPortfolioHolding(
                        client_id=client.id,
                        asset_class=asset_class,
                        asset_name=asset_name,
                        ticker=symbol,
                        value_usd_millions=value_usd_millions,
                        allocation_pct=allocation_pct,
                        unrealized_gain_pct=unrealized_gain_pct,
                        currency="USD",
                        is_shariah_compliant=(client.shariah_compliant and asset_class == "FIXED_INCOME"),
                        as_of_date=date.today(),
                    )
                    session.add(holding)
                    total_holdings += 1

            await session.commit()
            print(f"✅ Seeded {total_holdings} portfolio holdings for {len(clients)} clients")
        except Exception as e:
            print(f"⚠️  Could not seed portfolio holdings: {e}")
            import traceback
            traceback.print_exc()
            await session.rollback()
            raise

async def seed_opportunities():
    """Seed sales pipeline opportunities for demo clients"""
    from app.models.client_data import DemoClient
    from app.models.journey import JourneyOpportunity
    from sqlalchemy import select
    import random

    # Opportunity templates with stages
    opportunity_data = [
        ("ACTIONABLE", "Portfolio Review Needed", 50000, 20),
        ("CONTACTED_ENGAGED", "Rebalancing Discussion", 75000, 40),
        ("DISCOVERY_RECOMMENDATION", "New Investment Opportunity", 120000, 50),
        ("CLIENT_ACCEPTANCE", "Approved Investment Plan", 200000, 70),
        ("TRADE_EXECUTION", "Executing Trades", 150000, 90),
        ("SALES_REALIZED", "Completed Transaction", 100000, 100),
    ]

    async with async_session_maker() as session:
        try:
            result = await session.execute(select(DemoClient))
            clients = result.scalars().all()

            total_opps = 0
            for client in clients:
                # Each client gets 1-2 opportunities
                num_opps = random.randint(1, 2)

                for i in range(num_opps):
                    stage, title_base, base_value, prob = random.choice(opportunity_data)
                    value = base_value * random.uniform(0.8, 1.5)

                    # Using ONLY the actual model fields
                    opp = JourneyOpportunity(
                        client_id=client.id,
                        title=f"{title_base} - {client.firstname} {client.lastname}",
                        stage=stage,
                        source="DEMO_SEED",
                        value_usd=value,
                        probability_pct=prob,
                    )
                    session.add(opp)
                    total_opps += 1

            await session.commit()
            print(f"✅ Seeded {total_opps} sales pipeline opportunities for {len(clients)} clients")
        except Exception as e:
            print(f"⚠️  Could not seed opportunities: {e}")
            import traceback
            traceback.print_exc()
            await session.rollback()
            raise

async def main():
    """Main seed function"""
    print("🌱 Seeding enhanced clients into demo_clients table...")

    if not settings.DATABASE_URL:
        raise RuntimeError("DATABASE_URL is required")

    try:
        await clear_demo_clients()
        await seed_demo_clients()
        await seed_portfolio_holdings()
        await seed_journey_profiles()
        await seed_opportunities()
        print("\n✅ Demo clients seeding complete!")
        print("\n📊 Summary:")
        print("  • 8 diverse clients in demo_clients table")
        print("  • Portfolio holdings with varied allocations")
        print("  • Journey profiles and signals created")
        print("  • Sales pipeline opportunities seeded")
        print("  • Journey system will now show enhanced clients")
        print("  • All dashboard/journey pages will use new data")
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        import traceback
        traceback.print_exc()
        raise

if __name__ == "__main__":
    asyncio.run(main())
