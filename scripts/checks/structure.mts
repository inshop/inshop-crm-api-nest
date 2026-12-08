import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['src', 'parity', 'scripts'];
const SKIPPED_FOLDERS = new Set([
  'node_modules',
  'dist',
  'fixtures',
  '__tests__',
]);
const SKIPPED_PATHS = new Set([
  'parity/api',
  'parity/e2e',
  'parity/scenarios',
  'parity/golden',
]);
const GRAB_BAG_FOLDERS = new Set(['utils', 'helpers', 'misc', 'common']);
const MAX_FILES_PER_FOLDER = 12;
const MIN_FILES_PER_SUBFOLDER = 3;

const violations: string[] = [];

function isTestFile(name: string): boolean {
  return /\.(spec|test)\./.test(name);
}

function words(name: string): string[] {
  return name.split(/[.\-_]/);
}

function repeatsFolder(fileName: string, folderName: string): boolean {
  const fileWords = words(fileName);
  const folderWords = words(folderName);
  return fileWords.some((_, start) =>
    folderWords.every((word, offset) => fileWords[start + offset] === word),
  );
}

function checkFolder(folder: string, name: string, isRoot: boolean): void {
  const entries = readdirSync(folder, { withFileTypes: true });
  const allFiles = entries.filter((entry) => entry.isFile());
  const files = allFiles.filter((entry) => !isTestFile(entry.name));

  if (files.length > MAX_FILES_PER_FOLDER) {
    violations.push(
      `${folder}: ${String(files.length)} product files, at most ${String(MAX_FILES_PER_FOLDER)}`,
    );
  }
  const groupsOnly = allFiles.length === 0;
  if (!isRoot && !groupsOnly && files.length < MIN_FILES_PER_SUBFOLDER) {
    violations.push(
      `${folder}: ${String(files.length)} product files, a subfolder holds at least ${String(MIN_FILES_PER_SUBFOLDER)}`,
    );
  }
  if (GRAB_BAG_FOLDERS.has(name)) {
    violations.push(`${folder}: grab-bag folder name`);
  }
  for (const file of files) {
    if (repeatsFolder(file.name, name)) {
      violations.push(
        `${join(folder, file.name)}: file name repeats its folder "${name}"`,
      );
    }
  }
  for (const entry of entries) {
    const path = join(folder, entry.name);
    if (
      entry.isDirectory() &&
      !SKIPPED_FOLDERS.has(entry.name) &&
      !SKIPPED_PATHS.has(path)
    ) {
      checkFolder(path, entry.name, false);
    }
  }
}

for (const root of ROOTS) {
  try {
    readdirSync(root);
  } catch {
    continue;
  }
  checkFolder(root, root, true);
}

if (violations.length > 0) {
  console.error(violations.join('\n'));
  process.exit(1);
}
console.log('structure ok');
