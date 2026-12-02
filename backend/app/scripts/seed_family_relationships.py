"""
Seed rich family relationship data for demo clients

Creates comprehensive family relationships, household groups, and connections
as originally envisioned in the product plan.
"""
import asyncio
from datetime import date
from uuid import uuid4
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from app.core.config import settings
from app.models.client_data import DemoClient
from app.models.family import FamilyRelationship, HouseholdGroup, HouseholdMembership

ASYNC_DATABASE_URL = settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
engine = create_async_engine(ASYNC_DATABASE_URL, echo=False)
async_session_maker = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

async def seed_family_relationships():
    """Seed comprehensive family relationships"""
    async with async_session_maker() as session:
        try:
            # Get clients
            result = await session.execute(select(DemoClient))
            clients_list = result.scalars().all()
            clients = {f"{c.firstname} {c.lastname}": c for c in clients_list}

            print(f"🔗 Seeding family relationships for {len(clients)} clients...")

            # Clear existing relationships
            await session.execute(delete(HouseholdMembership))
            await session.execute(delete(FamilyRelationship))
            await session.execute(delete(HouseholdGroup))

            # 1. Tan Family Office - Complex multi-generational family
            if "Tan Family Office" in clients:
                tan_fam = clients["Tan Family Office"]

                # Create household group
                tan_household = HouseholdGroup(
                    id=uuid4(),
                    tenant_id="FIXTURE_TENANT_001",
                    name="Tan Family Office Holdings",
                    primary_client_id=tan_fam.id,
                    total_aum_usd=tan_fam.aum_usd_millions * 1_000_000,
                    description="Multi-generational family office with operating companies and trusts"
                )
                session.add(tan_household)

                # Primary membership
                session.add(HouseholdMembership(
                    household_id=tan_household.id,
                    client_id=tan_fam.id,
                    relationship_role="PRIMARY",
                    ownership_pct=100.0
                ))

            # 2. Kenneth Wong - Spouse relationship
            if "Kenneth Wong" in clients and "Sarah Chen" in clients:
                kenneth = clients["Kenneth Wong"]
                sarah = clients["Sarah Chen"]

                # Create household
                wong_household = HouseholdGroup(
                    id=uuid4(),
                    tenant_id="FIXTURE_TENANT_001",
                    name="Wong-Chen Household",
                    primary_client_id=kenneth.id,
                    total_aum_usd=(kenneth.aum_usd_millions + sarah.aum_usd_millions) * 1_000_000,
                    description="Married couple with joint financial planning"
                )
                session.add(wong_household)

                # Memberships
                session.add(HouseholdMembership(
                    household_id=wong_household.id,
                    client_id=kenneth.id,
                    relationship_role="PRIMARY",
                    ownership_pct=55.0
                ))
                session.add(HouseholdMembership(
                    household_id=wong_household.id,
                    client_id=sarah.id,
                    relationship_role="SPOUSE",
                    ownership_pct=45.0
                ))

                # Bidirectional relationship
                session.add(FamilyRelationship(
                    id=uuid4(),
                    tenant_id="FIXTURE_TENANT_001",
                    client_id=kenneth.id,
                    related_client_id=sarah.id,
                    relationship_type="SPOUSE",
                    is_primary_contact=True
                ))
                session.add(FamilyRelationship(
                    id=uuid4(),
                    tenant_id="FIXTURE_TENANT_001",
                    client_id=sarah.id,
                    related_client_id=kenneth.id,
                    relationship_type="SPOUSE",
                    is_primary_contact=False
                ))

            # 3. Ahmad Rahman - Family with dependents
            if "Ahmad Rahman" in clients:
                ahmad = clients["Ahmad Rahman"]

                rahman_household = HouseholdGroup(
                    id=uuid4(),
                    tenant_id="FIXTURE_TENANT_001",
                    name="Rahman Family",
                    primary_client_id=ahmad.id,
                    total_aum_usd=ahmad.aum_usd_millions * 1_000_000,
                    description="Family with education planning and succession needs"
                )
                session.add(rahman_household)

                session.add(HouseholdMembership(
                    household_id=rahman_household.id,
                    client_id=ahmad.id,
                    relationship_role="PRIMARY",
                    ownership_pct=100.0
                ))

            # 4. Priya Sharma & Michelle Lim - Business partners
            if "Priya Sharma" in clients and "Michelle Lim" in clients:
                priya = clients["Priya Sharma"]
                michelle = clients["Michelle Lim"]

                # Business relationship
                session.add(FamilyRelationship(
                    id=uuid4(),
                    tenant_id="FIXTURE_TENANT_001",
                    client_id=priya.id,
                    related_client_id=michelle.id,
                    relationship_type="BUSINESS_PARTNER",
                    is_primary_contact=True,
                    notes="Co-investors in several ventures"
                ))
                session.add(FamilyRelationship(
                    id=uuid4(),
                    tenant_id="FIXTURE_TENANT_001",
                    client_id=michelle.id,
                    related_client_id=priya.id,
                    relationship_type="BUSINESS_PARTNER",
                    is_primary_contact=False
                ))

            # 5. David Lee & Robert Tan - Professional network
            if "David Lee" in clients and "Robert Tan" in clients:
                david = clients["David Lee"]
                robert = clients["Robert Tan"]

                session.add(FamilyRelationship(
                    id=uuid4(),
                    tenant_id="FIXTURE_TENANT_001",
                    client_id=david.id,
                    related_client_id=robert.id,
                    relationship_type="PROFESSIONAL",
                    notes="Industry colleagues, tech sector"
                ))

            await session.commit()

            # Count results
            result = await session.execute(select(HouseholdGroup))
            households = len(result.scalars().all())
            result = await session.execute(select(FamilyRelationship))
            relationships = len(result.scalars().all())
            result = await session.execute(select(HouseholdMembership))
            memberships = len(result.scalars().all())

            print(f"✅ Seeded {households} households, {relationships} relationships, {memberships} memberships")

        except Exception as e:
            print(f"❌ Error seeding relationships: {e}")
            import traceback
            traceback.print_exc()
            await session.rollback()
            raise

async def main():
    print("🌱 Seeding family relationships and households...")
    await seed_family_relationships()
    print("\n✅ Family relationship seeding complete!")

if __name__ == "__main__":
    asyncio.run(main())
