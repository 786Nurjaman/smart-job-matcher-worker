import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const migrationName = process.argv[2];

if (!migrationName) {
  console.error('Error: Migration name is required');
  console.log('Usage: npm run db-migrate:create -- <migration-name>');
  process.exit(1);
}

const projectRoot = path.resolve(__dirname, '../..');
const migrationsPath = path.join(projectRoot, 'src/core/database/migrations');

try {
  // Generate JavaScript migration file using Sequelize CLI
  console.log(`Generating migration: ${migrationName}...`);
  execSync(
    `node -r ts-node/register node_modules/.bin/sequelize-cli migration:generate --name ${migrationName}`,
    { stdio: 'pipe', cwd: projectRoot }
  );

  // Find the generated JS file (Sequelize CLI generates it with timestamp)
  const files = fs.readdirSync(migrationsPath);
  const jsFile = files.find((f) => f.endsWith(`-${migrationName}.js`));

  if (!jsFile) {
    console.error('Error: Could not find generated migration file');
    process.exit(1);
  }

  const jsFilePath = path.join(migrationsPath, jsFile);
  const tsFileName = jsFile.replace('.js', '.ts');
  const tsFilePath = path.join(migrationsPath, tsFileName);

  // Read the generated JS file
  const jsContent = fs.readFileSync(jsFilePath, 'utf8');

  // Convert to TypeScript
  const tsContent = jsContent
    .replace(/'use strict';\s*\n\s*/g, '')
    .replace(
      /module\.exports = \{/g,
      "/** @type {import('sequelize-cli').Migration} */\nexport = {"
    )
    .trim();

  // Write TypeScript file
  fs.writeFileSync(tsFilePath, tsContent);

  // Delete the JavaScript file
  fs.unlinkSync(jsFilePath);

  console.log(`✓ Created TypeScript migration: ${tsFileName}`);
} catch (error) {
  console.error('Error creating migration:', error);
  process.exit(1);
}
