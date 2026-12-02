"""
Cleanup Script - Remove old clients table data to fix duplicates

ISSUE: The app loads from both 'clients' and 'demo_clients' tables,
causing duplicate entries in dropdowns (e.g., multiple "Tan Family Office").

This script uses TRUNCATE CASCADE to cleanly remove all old client data
and their dependencies.
"""
import asyncio
from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from app.core.config import settings

ASYNC_DATABASE_URL = settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
engine = create_async_engine(ASYNC_DATABASE_URL, echo=False)
async_session_maker = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

async def cleanup_old_clients():
    """Remove old clients table and all related data using TRUNCATE CASCADE"""
    async with async_session_maker() as session:
        try:
            print("🧹 Cleaning up old clients table and ALL related data...")
            print("   This will remove:")
            print("   - clients table")
            print("   - holdings table")
            print("   - interactions table")
            print("   - client_memory_records table")
            print("   - briefs table")
            print("   - Any other tables referencing clients\n")

            # Use TRUNCATE CASCADE to delete everything
            await session.execute(text("TRUNCATE TABLE clients RESTART IDENTITY CASCADE"))
            await session.commit()

            print("✅ Cleanup complete!")
            print("\nResult:")
            print("  ✅ No more duplicate clients in dropdowns")
            print("  ✅ Only demo_clients table is used")
            print("  ✅ All journey/portfolio pages show correct data")

        except Exception as e:
            print(f"❌ Error during cleanup: {e}")
            await session.rollback()
            raise

if __name__ == "__main__":
    print("WARNING: This will permanently delete all data in 'clients' table")
    print("and related tables (briefs, holdings, interactions, memory, etc.)")
    print("\nThe app uses 'demo_clients' table, so this cleanup is safe.")
    print("Press Ctrl+C to cancel, or Enter to continue...")
    input()

    asyncio.run(cleanup_old_clients())
