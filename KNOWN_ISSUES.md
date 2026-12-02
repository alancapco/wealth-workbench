# Known Issues & Cleanup Tasks

## Issue: Duplicate Clients in Dropdowns

**Problem:** Client dropdowns show duplicate entries (e.g., multiple "Tan Family Office", "Kenneth Wong", "Ahmad Rahman") because the app loads from BOTH `clients` and `demo_clients` tables.

**Root Cause:** 
- Original seeding put data in `clients` table
- Journey/portfolio system uses `demo_clients` table  
- Enhanced data was seeded into `demo_clients` table
- App context loads from both tables (`app-context.tsx` lines 128-129)

**Solution:** Run the cleanup script to remove old clients table data:

```bash
cd backend
.venv/bin/python -m app.scripts.cleanup_old_clients
```

This uses TRUNCATE CASCADE to safely remove all old client data and dependencies.

## Issue: New Tan Family Office Has No Family Graph

**Problem:** The newly seeded Tan Family Office shows "1 nodes, 0 links" instead of a family relationship graph.

**Root Cause:**
- Old Tan Family Office had `family_entities` JSON field with relationship data
- New `demo_clients` table doesn't have `family_entities` field
- Family relationships are stored in separate tables: `family_relationships`, `household_groups`, `household_memberships`
- These relationship tables are currently empty for new clients

**Solution (Future Iteration):**
Seed family relationship data into the relationship tables for Tan Family Office:

```sql
-- family_relationships table
INSERT INTO family_relationships (client_id, related_client_id, relationship_type, ...)
VALUES (...);

-- household_groups table  
INSERT INTO household_groups (name, primary_client_id, ...)
VALUES ('Tan Family Office', <client_id>, ...);

-- household_memberships table
INSERT INTO household_memberships (household_id, client_id, role, ...)
VALUES (...);
```

Or create a seed function in `seed_demo_clients_table.py` to seed family relationships.

## Current State

**What Works:**
- ✅ 8 enhanced demo clients in `demo_clients` table
- ✅ 45 portfolio holdings with diverse allocations
- ✅ Journey profiles (RPQ, risk assessments)
- ✅ Journey prioritization and scoring
- ✅ Portfolio analytics and charts
- ✅ All pages pull from database
- ✅ No more fake CSV clients (after cleanup)

**What Needs Work:**
- ⚠️ Duplicate entries in dropdowns (run cleanup script)
- ⚠️ Tan Family Office missing family graph (seed relationship data)
- ⚠️ Old `clients` table still exists (run cleanup script)

## Cleanup Priority

1. **High Priority:** Run `cleanup_old_clients.py` to remove duplicates
2. **Medium Priority:** Seed family relationship data for Tan Family Office
3. **Low Priority:** Add family relationships for other clients if needed
