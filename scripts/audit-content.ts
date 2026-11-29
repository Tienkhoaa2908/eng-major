import { auditPassages } from "../lib/audit";
import { passages } from "../content/passages";

const errors = auditPassages(passages);
if (errors.length > 0) {
  console.error(`Content audit failed (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`OK ${passages.length} passage${passages.length === 1 ? "" : "s"}`);
