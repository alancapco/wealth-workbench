"""
Seed rich family relationship data for demo clients

Creates comprehensive family relationships, household groups, and connections
as originally envisioned in the product plan.

NOTE: Family tables reference 'clients' table (not demo_clients), so we need
to ensure clients table has the data.
"""
import asyncio
from datetime import datetime, UTC
from uuid import uuid4
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from app.core.config import settings
from app.models.models import Client
from app.models.family import FamilyRelationship, HouseholdGroup, HouseholdMembership

ASYNC_DATABASE_URL = settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
engine = create_async_engine(ASYNC_DATABASE_URL, echo=False)
async_session_maker = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

async def seed_family_relationships():
    """Seed comprehensive family relationships"""
    async with async_session_maker() as session:
        try:
            # First, ensure ALL clients have tenant_id set (required for foreign keys)
            result = await session.execute(select(Client).where(Client.tenant_id.is_(None)))
            clients_without_tenant = result.scalars().all()

            if clients_without_tenant:
                print(f"⚠️  Setting tenant_id for {len(clients_without_tenant)} clients...")
                for client in clients_without_tenant:
                    client.tenant_id = "FIXTURE_TENANT_001"
                await session.commit()
                print(f"✅ All clients now have tenant_id set")

            # Get clients from clients table (not demo_clients)
            result = await session.execute(select(Client))
            clients_list = result.scalars().all()
            clients = {c.name: c for c in clients_list}

            print(f"🔗 Seeding family relationships for {len(clients)} clients...")

            # Clear existing relationships
            await session.execute(delete(HouseholdMembership))
            await session.execute(delete(FamilyRelationship))
            await session.execute(delete(HouseholdGroup))

            if len(clients) == 0:
                print("⚠️  No clients found in clients table. Run seed_demo_data.py first.")
                return

            # 1. Tan Family Office - Complex family
            if "Tan Family Office" in clients:
                tan = clients["Tan Family Office"]

                tan_household = HouseholdGroup(
                    id=uuid4(),
                    tenant_id=tan.tenant_id or "FIXTURE_TENANT_001",
                    household_name="Tan Family Office Holdings",
                    primary_contact_id=tan.id,
                    created_by="demo-seed",
                )
                session.add(tan_household)

                session.add(HouseholdMembership(
                    id=uuid4(),
                    tenant_id=tan.tenant_id or "FIXTURE_TENANT_001",
                    household_id=tan_household.id,
                    client_id=tan.id,
                    role="PRIMARY",
                ))

            # 2. Kenneth Wong & Sarah Chen - Married couple
            if "Kenneth Wong" in clients and "Sarah Chen" in clients:
                kenneth = clients["Kenneth Wong"]
                sarah = clients["Sarah Chen"]

                wong_household = HouseholdGroup(
                    id=uuid4(),
                    tenant_id=kenneth.tenant_id or "FIXTURE_TENANT_001",
                    household_name="Wong-Chen Household",
                    primary_contact_id=kenneth.id,
                    created_by="demo-seed",
                )
                session.add(wong_household)

                session.add(HouseholdMembership(
                    id=uuid4(),
                    tenant_id=kenneth.tenant_id or "FIXTURE_TENANT_001",
                    household_id=wong_household.id,
                    client_id=kenneth.id,
                    role="PRIMARY",
                ))
                session.add(HouseholdMembership(
                    id=uuid4(),
                    tenant_id=sarah.tenant_id,
                    household_id=wong_household.id,
                    client_id=sarah.id,
                    role="MEMBER",  # Role must be PRIMARY or MEMBER only
                ))

                # Bidirectional spouse relationship
                session.add(FamilyRelationship(
                    id=uuid4(),
                    tenant_id=kenneth.tenant_id or "FIXTURE_TENANT_001",
                    client_a_id=kenneth.id,
                    client_b_id=sarah.id,
                    relationship_type="SPOUSE",
                    confirmed_by="demo-seed",
                ))

            # 3. Ahmad Rahman - Family household
            if "Ahmad Rahman" in clients:
                ahmad = clients["Ahmad Rahman"]

                rahman_household = HouseholdGroup(
                    id=uuid4(),
                    tenant_id=ahmad.tenant_id or "FIXTURE_TENANT_001",
                    household_name="Rahman Family",
                    primary_contact_id=ahmad.id,
                    created_by="demo-seed",
                )
                session.add(rahman_household)

                session.add(HouseholdMembership(
                    id=uuid4(),
                    tenant_id=ahmad.tenant_id or "FIXTURE_TENANT_001",
                    household_id=rahman_household.id,
                    client_id=ahmad.id,
                    role="PRIMARY",
                ))

            # 4. Priya Sharma & Michelle Lim - Siblings relationship
            if "Priya Sharma" in clients and "Michelle Lim" in clients:
                priya = clients["Priya Sharma"]
                michelle = clients["Michelle Lim"]

                session.add(FamilyRelationship(
                    id=uuid4(),
                    tenant_id=priya.tenant_id or "FIXTURE_TENANT_001",
                    client_a_id=priya.id,
                    client_b_id=michelle.id,
                    relationship_type="SIBLING",
                    confirmed_by="demo-seed",
                    relationship_metadata={"note": "Professional collaboration"}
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
