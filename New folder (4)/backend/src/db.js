const knex = require('knex');
const config = require('../../knexfile');
const env = process.env.NODE_ENV || 'development';
const db = knex(config[env]);
module.exports = db;

// ---- Auto Migrations/Seeds ----
async function runMigrations() {
  try {
    await db.migrate.latest();
    console.log("✅ Migrations applied");
    if (process.env.SEED === "true") {
      await db.seed.run();
      console.log("🌱 Seeds applied");
    }
  } catch (err) {
    console.error("❌ Migration/Seed error:", err);
  }
}
runMigrations();
// ---- End Auto Migrations/Seeds ----
