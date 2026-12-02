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

async def main():
    """Main seed function"""
    print("🌱 Seeding enhanced clients into demo_clients table...")

    if not settings.DATABASE_URL:
        raise RuntimeError("DATABASE_URL is required")

    try:
        await clear_demo_clients()
        await seed_demo_clients()
        await seed_journey_profiles()
        print("\n✅ Demo clients seeding complete!")
        print("\n📊 Summary:")
        print("  • 8 diverse clients in demo_clients table")
        print("  • Journey profiles and signals created")
        print("  • Journey system will now show enhanced clients")
        print("  • All dashboard/journey pages will use new data")
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        import traceback
        traceback.print_exc()
        raise

if __name__ == "__main__":
    asyncio.run(main())
