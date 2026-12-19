import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import handouts from './handouts.json' with { type: 'json' }

const dir = new URL('../学院活动集合网站/public/downloads/workshops/', import.meta.url)
const digest = bytes => createHash('sha256').update(bytes).digest('hex')

async function prepare([name, { url, sha256 }]) {
  if (!/^[a-z0-9-]+\.pdf$/.test(name)) throw new Error(`Invalid PDF filename: ${name}`)
  const file = new URL(name, dir)
  try {
    if (digest(await readFile(file)) === sha256) return
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(60000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = Buffer.from(await response.arrayBuffer())
      if (digest(data) !== sha256 || !data.toString('ascii', 0, 5).startsWith('%PDF-')) {
        throw new Error('Unexpected PDF content or SHA-256')
      }
      const temp = new URL(`.${name}.${process.pid}.tmp`, dir)
      await writeFile(temp, data)
      await rename(temp, file)
      return
    } catch (error) {
      if (attempt === 3) throw new Error(`Unable to prepare ${name} from ${url}`, { cause: error })
      await delay(1000 * attempt)
    }
  }
}

await mkdir(dir, { recursive: true })
const queue = Object.entries(handouts).values()
async function worker() {
  for (const entry of queue) await prepare(entry)
}
await Promise.all(Array.from({ length: 4 }, worker))
console.log(`Verified ${Object.keys(handouts).length} Workshop PDFs`)
