// Keep the original build command working alongside Dawn's ./sample --render.
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"

execFileSync(fileURLToPath(new URL("../sample", import.meta.url)), ["--render"], { stdio: "inherit" })
