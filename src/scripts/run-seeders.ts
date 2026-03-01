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

const seedersPath = path.resolve(__dirname, '../core/database/seeders');

const umzug = new Umzug({
  migrations: {
    path: seedersPath,
    pattern: /\.(js|ts)$/,
    params: [sequelize.getQueryInterface()],
  },
  storage: 'sequelize',
  storageOptions: {
    sequelize,
    tableName: 'SequelizeSeedMeta',
  },
  logging: (message) => console.log(message),
});

const command = process.argv[2] || 'up';

async function runSeeders() {
  try {
    if (command === 'up') {
      console.log('Running seeders...');
      const seeders = await umzug.up();
      if (seeders.length === 0) {
        console.log('No seeders were executed, all seeders were already run.');
      } else {
        seeders.forEach((seeder: any) => {
          console.log(`✓ Executed: ${seeder.file || seeder.name || 'unknown'}`);
        });
        console.log('All seeders have been executed successfully.');
      }
    } else if (command === 'down') {
      console.log('Reverting last seeder...');
      const seeders = await umzug.down();
      if (seeders.length === 0) {
        console.log('No seeders to revert.');
      } else {
        seeders.forEach((seeder: any) => {
          console.log(`✓ Reverted: ${seeder.file || seeder.name || 'unknown'}`);
        });
        console.log('Seeder reverted successfully.');
      }
    } else if (command === 'status') {
      const executed = await umzug.executed();
      const pending = await umzug.pending();

      console.log('\n=== Executed Seeders ===');
      if (executed.length === 0) {
        console.log('No executed seeders.');
      } else {
        executed.forEach((seeder: any) => {
          console.log(`✓ ${seeder.file || seeder.name || 'unknown'}`);
        });
      }

      console.log('\n=== Pending Seeders ===');
      if (pending.length === 0) {
        console.log('No pending seeders.');
      } else {
        pending.forEach((seeder: any) => {
          console.log(`○ ${seeder.file || seeder.name || 'unknown'}`);
        });
      }
    } else {
      console.error(`Unknown command: ${command}`);
      console.log('Usage: npm run db-seed:up|down|status');
      process.exit(1);
    }
  } catch (error) {
    console.error('Seeder error:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

runSeeders();
