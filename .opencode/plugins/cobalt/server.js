import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Plugin } from '@opencode/plugin';

const moduleDir = path.dirname(fileURLToPath(import.meta.url));

function resolveCobaltRoot() {
  const markerPath = path.join(moduleDir, '.cobalt-root');
  if (fs.existsSync(markerPath)) {
    const marked = fs.readFileSync(markerPath, 'utf8').trim();
    if (marked) return marked;
  }
  if (process.env.COBALT_ROOT) return path.resolve(process.env.COBALT_ROOT);
  return path.resolve(moduleDir, '..', '..', '..');
}

export default Plugin.define({
  id: 'cobalt',
  async setup(ctx) {
    const cobaltRoot = resolveCobaltRoot();
    const serverEntry = path.join(cobaltRoot, 'cli', 'mcp-server.mjs');
    if (!fs.existsSync(serverEntry)) return undefined;

    const registration = await ctx.mcp.transform((editor) => {
      if (editor.get('cobalt-tools')) return;
      editor.set('cobalt-tools', {
        type: 'local',
        command: [process.execPath, serverEntry, '--profile', 'core'],
        cwd: cobaltRoot
      });
    });

    return () => {
      void registration.dispose();
    };
  }
});
