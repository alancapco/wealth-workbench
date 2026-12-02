"""
Seed journey signals for demo clients.

Generates realistic signals based on client data:
- RPQ expiry warnings
- SAA drift alerts
- Inactivity flags
- Market opportunities

Run: cd backend && uv run python -m app.scripts.seed_journey_signals
"""
import asyncio
from datetime import date, datetime, UTC, timedelta
from uuid import uuid4

from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker

from app.core.config import settings
from app.models.client_data import DemoClient, ClientPortfolioHolding
from app.models.journey import JourneySignal, JourneyInvestorProfile

# Convert to async URL
ASYNC_DATABASE_URL = settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
engine = create_async_engine(ASYNC_DATABASE_URL, echo=False)
async_session_maker = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


async def generate_rpq_signals(db: AsyncSession, clients: list[DemoClient]) -> int:
    """Generate RPQ expiry signals for clients with expired or expiring profiles."""
    count = 0
    today = date.today()

    # Get investor profiles with RPQ data
    profiles_stmt = select(JourneyInvestorProfile)
    result = await db.execute(profiles_stmt)
    profiles = {p.client_id: p for p in result.scalars().all()}

    for client in clients:
        profile = profiles.get(client.id)
        if not profile or not profile.expiry_date:
            # Create signal for missing RPQ
            signal = JourneySignal(
                id=uuid4(),
                client_id=client.id,
                kind="RPQ_EXPIRY",
                summary=f"RPQ profile missing - assessment required",
                active=True,
                as_of=date.today(), source="signal_generator",
            )
            db.add(signal)
            count += 1
        else:
            # Check if RPQ is expiring (within 30 days) or expired
            days_until_expiry = (profile.expiry_date - today).days

            if days_until_expiry < 0:
                signal = JourneySignal(
                    id=uuid4(),
                    client_id=client.id,
                    kind="RPQ_EXPIRY",
                    summary=f"RPQ expired {abs(days_until_expiry)} days ago - urgent renewal required",
                    active=True,
                    as_of=date.today(), source="signal_generator",
                )
                db.add(signal)
                count += 1
            elif days_until_expiry < 30:
                signal = JourneySignal(
                    id=uuid4(),
                    client_id=client.id,
                    kind="RPQ_EXPIRY",
                    summary=f"RPQ expires in {days_until_expiry} days - renewal recommended",
                    active=True,
                    as_of=date.today(), source="signal_generator",
                )
                db.add(signal)
                count += 1

    return count


async def generate_saa_drift_signals(db: AsyncSession, clients: list[DemoClient]) -> int:
    """Generate SAA drift signals for clients with portfolio allocation issues."""
    count = 0

    # Simplified SAA targets by risk profile
    saa_targets = {
        "Conservative": {"Equities": 30, "Fixed Income": 50, "Cash": 20},
        "Moderate": {"Equities": 50, "Fixed Income": 35, "Cash": 15},
        "Aggressive": {"Equities": 70, "Fixed Income": 20, "Cash": 10},
    }
    drift_threshold = 10  # 10% drift triggers signal

    for client in clients:
        # Get holdings for this client
        holdings_stmt = select(ClientPortfolioHolding).where(
            ClientPortfolioHolding.client_id == client.id
        )
        result = await db.execute(holdings_stmt)
        holdings = result.scalars().all()

        if not holdings:
            continue

        # Calculate current allocation
        total_value = sum(h.value_usd_millions or 0 for h in holdings)
        if total_value == 0:
            continue

        allocation = {}
        for holding in holdings:
            asset_class = holding.asset_class or "Other"
            allocation[asset_class] = allocation.get(asset_class, 0) + (holding.value_usd_millions or 0)

        # Convert to percentages
        allocation_pct = {k: (v / total_value * 100) for k, v in allocation.items()}

        # Get target allocation
        risk_profile = client.risk_profile or "Moderate"
        targets = saa_targets.get(risk_profile, saa_targets["Moderate"])

        # Check for significant drift
        max_drift = 0
        drift_details = []
        for asset_class, target_pct in targets.items():
            actual_pct = allocation_pct.get(asset_class, 0)
            drift = actual_pct - target_pct
            abs_drift = abs(drift)

            if abs_drift > drift_threshold:
                direction = "overweight" if drift > 0 else "underweight"
                drift_details.append(f"{asset_class} {direction} by {abs_drift:.1f}%")
                max_drift = max(max_drift, abs_drift)

        if drift_details:
            signal = JourneySignal(
                id=uuid4(),
                client_id=client.id,
                kind="SAA_DRIFT",
                summary=f"Portfolio drift detected: {', '.join(drift_details)}",
                active=True,
                as_of=date.today(),
                source="signal_generator",
            )
            db.add(signal)
            count += 1

    return count


async def generate_inactivity_signals(db: AsyncSession, clients: list[DemoClient]) -> int:
    """Generate inactivity signals for clients with no recent contact."""
    count = 0
    today = datetime.now(UTC)

    # Get last conversation date for each client (simplified - would need actual data)
    # For demo purposes, generate signals for clients who theoretically haven't been contacted

    for i, client in enumerate(clients):
        # Create inactivity signals for some clients (every 3rd client for variety)
        if i % 3 == 0:
            days_inactive = 45 + (i * 5)  # Vary the inactivity period
            signal = JourneySignal(
                id=uuid4(),
                client_id=client.id,
                kind="INACTIVITY",
                summary=f"No contact in {days_inactive} days - check-in recommended",
                active=True,
                as_of=date.today(),
                source="signal_generator",
            )
            db.add(signal)
            count += 1

    return count


async def generate_opportunity_signals(db: AsyncSession, clients: list[DemoClient]) -> int:
    """Generate market opportunity signals for clients."""
    count = 0

    opportunities = [
        ("Bond yields attractive", "Fixed income opportunities with improved yields"),
        ("Dividend season approaching", "High-quality dividend stocks offering income"),
        ("Market correction opportunity", "Quality assets available at reduced valuations"),
    ]

    for i, client in enumerate(clients):
        # Give different clients different opportunities
        opp_type, description = opportunities[i % len(opportunities)]

        # Only create for clients with significant AUM
        if (client.aum_usd_millions or 0) > 2:
            signal = JourneySignal(
                id=uuid4(),
                client_id=client.id,
                kind="OPPORTUNITY",
                summary=f"{opp_type} - {description}",
                active=True,
                as_of=date.today(),
                source="signal_generator",
            )
            db.add(signal)
            count += 1

    return count


async def main():
    """Generate journey signals for all demo clients."""
    async with async_session_maker() as db:
        print("🧹 Cleaning existing signals...")
        await db.execute(delete(JourneySignal))
        await db.commit()

        print("📊 Loading demo clients...")
        result = await db.execute(select(DemoClient))
        clients = result.scalars().all()

        if not clients:
            print("❌ No demo clients found. Run seed_demo_data.py first.")
            return

        print(f"✅ Found {len(clients)} demo clients")

        print("\n🔔 Generating signals...")

        rpq_count = await generate_rpq_signals(db, clients)
        print(f"  ✅ Generated {rpq_count} RPQ expiry signals")

        saa_count = await generate_saa_drift_signals(db, clients)
        print(f"  ✅ Generated {saa_count} SAA drift signals")

        inactivity_count = await generate_inactivity_signals(db, clients)
        print(f"  ✅ Generated {inactivity_count} inactivity signals")

        opportunity_count = await generate_opportunity_signals(db, clients)
        print(f"  ✅ Generated {opportunity_count} opportunity signals")

        await db.commit()

        total = rpq_count + saa_count + inactivity_count + opportunity_count
        print(f"\n✅ Total signals generated: {total}")
        print(f"📊 Average signals per client: {total / len(clients):.1f}")

        # Verify
        result = await db.execute(select(JourneySignal).where(JourneySignal.active == True))
        active_signals = result.scalars().all()
        print(f"🔍 Verified: {len(active_signals)} active signals in database")


if __name__ == "__main__":
    asyncio.run(main())
