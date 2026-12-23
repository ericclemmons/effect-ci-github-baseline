import { readdirSync, statSync } from "node:fs"
import { join } from "node:path"

const limit = 400_000
const size = readdirSync(".cloudflare/output/v1/workers/default/assets", { recursive: true, withFileTypes: true }).filter(file => /\.(js|css)$/.test(file.name)).reduce((sum, file) => sum + statSync(join(file.parentPath, file.name)).size, 0)
console.log(`JavaScript and CSS: ${size} bytes, limit ${limit}`)
if (!size || size > limit) process.exit(1)
