import * as path from 'path';
import { Sequelize } from 'sequelize-typescript';
import * as Umzug from 'umzug';
import * as dotenv from 'dotenv';
import migrationConfig = require('../core/database/migration.config');

dotenv.config();

const env = process.env.NODE_ENV || 'development';
const config = migrationConfig[env];

if (!config) {
  console.error(`No configuration found for environment: ${env}`);
  process.exit(1);
}

const sequelize = new Sequelize({
  ...config,
  logging: false,
});

const migrationsPath = path.resolve(__dirname, '../core/database/migrations');

const umzug = new Umzug({
  migrations: {
    path: migrationsPath,
    pattern: /\.(js|ts)$/,
    params: [sequelize.getQueryInterface(), sequelize.constructor],
  },
  storage: 'sequelize',
  storageOptions: {
    sequelize,
  },
  logging: (message) => console.log(message),
});

const command = process.argv[2] || 'up';

async function runMigrations() {
  try {
    if (command === 'up') {
      console.log('Running migrations...');
      const migrations = await umzug.up();
      if (migrations.length === 0) {
        console.log(
          'No migrations were executed, database schema was already up to date.'
        );
      } else {
        migrations.forEach((migration: any) => {
          console.log(
            `✓ Executed: ${migration.file || migration.name || 'unknown'}`
          );
        });
        console.log('All migrations have been executed successfully.');
      }
    } else if (command === 'down') {
      console.log('Reverting last migration...');
      const migrations = await umzug.down();
      if (migrations.length === 0) {
        console.log('No migrations to revert.');
      } else {
        migrations.forEach((migration: any) => {
          console.log(
            `✓ Reverted: ${migration.file || migration.name || 'unknown'}`
          );
        });
        console.log('Migration reverted successfully.');
      }
    } else if (command === 'status') {
      const executed = await umzug.executed();
      const pending = await umzug.pending();

      console.log('\n=== Executed Migrations ===');
      if (executed.length === 0) {
        console.log('No executed migrations.');
      } else {
        executed.forEach((migration: any) => {
          console.log(`✓ ${migration.file || migration.name || 'unknown'}`);
        });
      }

      console.log('\n=== Pending Migrations ===');
      if (pending.length === 0) {
        console.log('No pending migrations.');
      } else {
        pending.forEach((migration: any) => {
          console.log(`○ ${migration.file || migration.name || 'unknown'}`);
        });
      }
    } else {
      console.error(`Unknown command: ${command}`);
      console.log('Usage: npm run db-migrate:up|down|status');
      process.exit(1);
    }
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

runMigrations();
