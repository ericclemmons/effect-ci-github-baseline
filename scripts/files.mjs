import { existsSync, globSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"

const [page] = globSync(".cloudflare/output/v1/workers/default/assets/index.html")
if (!page) throw Error("The build has no index.html")
const linked = [...readFileSync(page, "utf8").matchAll(/(?:src|href)="(\/[^"]+)"/g)].map(match => match[1])
const missing = linked.filter(path => !existsSync(join(dirname(page), path)))
console.log(`${linked.length} linked files, ${missing.length} missing`)
if (!linked.length || missing.length) process.exit(1)
