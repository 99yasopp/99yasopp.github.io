/** Add the archived desk site to the One Object build. */
import { cp, rm } from 'node:fs/promises';

await rm('dist/living-workspace', { recursive: true, force: true });
await cp('living-workspace/dist', 'dist/living-workspace', { recursive: true });
console.log('dist/: One Object at /, Living Workspace at /living-workspace/');
