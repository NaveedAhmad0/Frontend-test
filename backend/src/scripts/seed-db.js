const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

const seedDatabase = async () => {
  try {
    // Read SQL files
    const tablesSQL = fs.readFileSync(
      path.join(__dirname, "../../seed_db/tables.sql"),
      "utf-8"
    );
    const seedSQL = fs.readFileSync(
      path.join(__dirname, "../../seed_db/seed-db.sql"),
      "utf-8"
    );

    // Connect to database using pg client to execute raw SQL
    const client = new Client({
      connectionString: process.env.DATABASE_URL,
    });

    await client.connect();
    console.log("Connected to database...");

    // Drop existing tables if they exist (in reverse order of dependencies)
    console.log("Dropping existing tables (if any)...");
    const dropTablesSQL = `
      DROP TABLE IF EXISTS user_leaves CASCADE;
      DROP TABLE IF EXISTS user_leave_policy CASCADE;
      DROP TABLE IF EXISTS user_refresh_tokens CASCADE;
      DROP TABLE IF EXISTS leave_status CASCADE;
      DROP TABLE IF EXISTS permissions CASCADE;
      DROP TABLE IF EXISTS notice_recipient_types CASCADE;
      DROP TABLE IF EXISTS notices CASCADE;
      DROP TABLE IF EXISTS notice_status CASCADE;
      DROP TABLE IF EXISTS user_profiles CASCADE;
      DROP TABLE IF EXISTS access_controls CASCADE;
      DROP TABLE IF EXISTS users CASCADE;
      DROP TABLE IF EXISTS class_teachers CASCADE;
      DROP TABLE IF EXISTS leave_policies CASCADE;
      DROP TABLE IF EXISTS roles CASCADE;
      DROP TABLE IF EXISTS sections CASCADE;
      DROP TABLE IF EXISTS departments CASCADE;
      DROP TABLE IF EXISTS classes CASCADE;
    `;
    await client.query(dropTablesSQL);
    console.log("Existing tables dropped!");

    // Execute tables creation
    console.log("Creating tables...");
    await client.query(tablesSQL);
    console.log("Tables created successfully!");

    // Execute seed data insertion
    console.log("Seeding initial data...");
    await client.query(seedSQL);
    console.log("Data seeded successfully!");

    await client.end();
    console.log("Database seeding completed!");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
