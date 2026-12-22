import { readdirSync } from 'node:fs';

// ADR 0002 reserves these roots even if their catalog entries change.
const reserved = new Set([
  'core', 'font-db', 'font-ttf', 'sgnw-components', 'signmaker', 'core-php', 'core-py', 'font-py'
]);

for (const name of readdirSync(process.argv[2])) {
  if (reserved.has(name)) {
    console.error(`Cannot publish /${name}/ from the root site. It belongs to an independent project.`);
    process.exitCode = 1;
  }
}
