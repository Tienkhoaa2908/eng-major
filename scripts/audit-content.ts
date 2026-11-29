import { auditCurriculum } from "../lib/audit";
import { lessons, modules, outline } from "../content";

const errors = auditCurriculum(modules, outline, lessons);
if (errors.length > 0) {
  console.error(`Content audit failed (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
const readings = lessons.reduce((n, l) => n + l.readings.length, 0);
console.log(`OK ${modules.length} modules, ${outline.length} outlined lessons, ${lessons.length} authored, ${readings} readings`);
