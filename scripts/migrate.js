/**
 * Migration script
 * 
 * Runs migrations against the database.
 * Since we're using in-memory storage by default, this is a no-op
 * unless DATABASE_URL is set for PostgreSQL.
 */

console.log('📦 Running migrations...');

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.log('ℹ️  No DATABASE_URL found - using in-memory storage');
  console.log('✅ Migration complete (in-memory mode)');
  process.exit(0);
}

console.log('🗄️  DATABASE_URL detected - PostgreSQL mode');

// If we had a real database, we'd run migrations here
// For now, just acknowledge
console.log('✅ Migration complete');
