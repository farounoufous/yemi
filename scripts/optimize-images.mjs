// Convertit les captures de public/projects (PNG / JPG) en WebP léger (1280 px de large max).
// Lancé automatiquement avant « npm run dev » et « npm run build » ; ignore les images déjà converties.
import { readdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const dir = path.resolve('public/projects')
if (!existsSync(dir)) process.exit(0)

for (const file of await readdir(dir)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue
  const src = path.join(dir, file)
  const out = path.join(dir, file.replace(/\.(png|jpe?g)$/i, '.webp'))
  if (existsSync(out) && (await stat(out)).mtimeMs >= (await stat(src)).mtimeMs) continue
  await sharp(src).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out)
  console.log('WebP créé :', path.basename(out))
}
