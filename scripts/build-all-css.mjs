import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

async function exists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function collectTargets() {
  const targets = [];

  const rootConfig = path.join(ROOT_DIR, 'tailwind.config.js');
  const rootInput = path.join(ROOT_DIR, 'src.css');
  if ((await exists(rootConfig)) && (await exists(rootInput))) {
    targets.push({
      label: 'root',
      cwd: ROOT_DIR,
      config: rootConfig,
      input: rootInput,
      output: path.join(ROOT_DIR, 'styles.css'),
    });
  }

  const conceptsDir = path.join(ROOT_DIR, 'concepts');
  if (await exists(conceptsDir)) {
    const entries = await fs.readdir(conceptsDir, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const conceptDir = path.join(conceptsDir, entry.name);
      const config = path.join(conceptDir, 'tailwind.config.js');
      const input = path.join(conceptDir, 'src.css');
      if ((await exists(config)) && (await exists(input))) {
        targets.push({
          label: `concepts/${entry.name}`,
          cwd: conceptDir,
          config,
          input,
          output: path.join(conceptDir, 'styles.css'),
        });
      }
    }
  }

  return targets;
}

async function main() {
  const targets = await collectTargets();
  if (targets.length === 0) {
    console.log('No tailwind.config.js + src.css targets found yet. Skipping CSS build.');
    return;
  }

  for (const target of targets) {
    console.log(`Building CSS for ${target.label}...`);
    const result = spawnSync(
      'npx',
      [
        'tailwindcss',
        '-c',
        'tailwind.config.js',
        '-i',
        'src.css',
        '-o',
        'styles.css',
        '--minify',
      ],
      {
        cwd: target.cwd,
        stdio: 'inherit',
        shell: true,
      }
    );

    if (result.error) {
      console.error(`Failed to run tailwindcss for ${target.label}:`, result.error.message);
      process.exit(1);
    }
    if (result.status !== 0) {
      console.error(`tailwindcss exited with status ${result.status} for ${target.label}`);
      process.exit(result.status || 1);
    }
  }

  console.log(`Built CSS for ${targets.length} target(s).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
