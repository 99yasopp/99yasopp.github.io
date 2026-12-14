/** Combine both site builds into one Pages artifact: journey at /, desk at /living-workspace/. */
import { cp, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await cp('journey/dist', 'dist', { recursive: true });
await cp('living-workspace/dist', 'dist/living-workspace', { recursive: true });
console.log('dist/: journey at /, living-workspace at /living-workspace/');
