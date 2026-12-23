import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'out');

async function flattenNextSegmentDirs(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith('__next.')) {
      const files = await collectFiles(fullPath);
      for (const filePath of files) {
        const relFromRoute = path.relative(dir, filePath);
        const flatName = relFromRoute.split(path.sep).join('.');
        const destPath = path.join(dir, flatName);
        await fs.copyFile(filePath, destPath);
      }
      await fs.rm(fullPath, { recursive: true, force: true });
    } else if (!entry.name.startsWith('_next')) {
      await flattenNextSegmentDirs(fullPath);
    }
  }
}

async function collectFiles(dir) {
  const results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await collectFiles(full)));
    } else {
      results.push(full);
    }
  }
  return results;
}

try {
  await fs.access(OUT_DIR);
  await flattenNextSegmentDirs(OUT_DIR);
} catch (err) {
  console.error('Failed to normalize static export RSC segment paths:', err);
  process.exit(1);
}
