import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = dirname(fileURLToPath(import.meta.url))
mkdirSync(join(dir, 'dist'), { recursive: true })
copyFileSync(join(dir, 'src/index.css'), join(dir, 'dist/index.css'))
