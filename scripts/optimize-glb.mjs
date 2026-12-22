import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, quantize, weld } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const INPUT = resolve('..', '3d jersey', 'camisa_internacional_retro_free.glb');
const OUTPUT = resolve('public', 'models', 'jersey.glb');

const PY_WEBP = `
import sys, io
from PIL import Image
raw = sys.stdin.buffer.read()
im = Image.open(io.BytesIO(raw)).convert('RGB')
im.thumbnail((1536, 1536), Image.Resampling.LANCZOS)
out = io.BytesIO()
im.save(out, format='WEBP', quality=86, method=6)
sys.stdout.buffer.write(out.getvalue())
`;

function toWebp(pngBytes) {
  return execFileSync('python', ['-c', PY_WEBP], {
    input: Buffer.from(pngBytes),
    maxBuffer: 20 * 1024 * 1024,
  });
}

async function run() {
  await MeshoptEncoder.ready;
  mkdirSync(dirname(OUTPUT), { recursive: true });

  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({
      'meshopt.encoder': MeshoptEncoder,
    });

  const beforeBytes = statSync(INPUT).size;
  console.log(`Reading ${INPUT} (${(beforeBytes / 1024 / 1024).toFixed(2)} MB)...`);

  const document = await io.read(INPUT);
  document.createExtension(EXTTextureWebP).setRequired(true);

  for (const texture of document.getRoot().listTextures()) {
    const raw = texture.getImage();
    if (!raw) continue;
    const webp = toWebp(raw);
    texture.setImage(new Uint8Array(webp));
    texture.setMimeType('image/webp');
  }

  await document.transform(
    dedup(),
    prune({ keepAttributes: false }),
    weld(),
    quantize(),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
  );

  await io.write(OUTPUT, document);
  const afterBytes = statSync(OUTPUT).size;
  const pct = (((beforeBytes - afterBytes) / beforeBytes) * 100).toFixed(1);
  console.log(
    `Wrote optimized GLB to ${OUTPUT}: ${(afterBytes / 1024 / 1024).toFixed(2)} MB (-${pct}%)`,
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
