import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

// The owner's choice: the live stack follows `latest`; a stack variable pins a version only when needed.
test('the Portainer stack follows latest for every image', async () => {
  const stack = await readFile(new URL('../compose.portainer.yaml', import.meta.url), 'utf8');
  const images = [...stack.matchAll(/image: \$\{(\w+):-([^}]+)\}/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(images, [
    ['LABEL_CUPS_IMAGE', 'mrsnille/label-service-cups:latest'],
    ['LABEL_API_IMAGE', 'mrsnille/label-service:latest'],
    ['LABEL_STUDIO_IMAGE', 'mrsnille/label-studio:latest']]);
});
