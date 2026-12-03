// Seven-Day Desk-Break Plan — entry program for make.fun bounty
// u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// Writes one short seven-day desk-break plan for office workers to
// /output/entry.txt: one routine a day, five minutes or less, no equipment.
// Each day names the exact moves, how long to hold or repeat them, and when
// in the workday to do them. Every movement is gentle and safe for an
// ordinary office worker at a desk: slow, seated or standing by the chair,
// no twisting under load, no strain, nothing that needs supervision.

import { mkdirSync, writeFileSync } from "node:fs";

const plan = `Seven days, five minutes, chair only, no equipment. One routine a day, at the time shown.
Mon 9:30 — Neck: chin tucks x10, slow, 3 seconds each; ear to shoulder, hold 20 seconds each side; shoulder rolls x10, backwards.
Tue 11:00 — Eyes: look 6 metres away for 20 seconds; blink slowly x20; cover eyes with palms for 30 seconds.
Wed 14:00 — Posture: sit tall, squeeze shoulder blades 5 seconds x8; seated cat-cow x8, slow; stand by the chair, reach both arms up, hold 20 seconds.
Thu 10:00 — Breathing: breathe in 4 seconds, out 6 seconds, x6; drop shoulders on every out-breath; unclench jaw, lips together, teeth apart.
Fri 15:30 — Back: slow, gentle seated twist, hold 20 seconds each side; gently hug one knee to chest 20 seconds each leg; ankle circles x10 each foot.
Sat 10:00 — Hands: spread fingers wide, hold 5 seconds x5; wrist circles x10 each way; shake hands loose 20 seconds.
Sun 18:00 — Full reset: chin tucks x5, eye rest 20 seconds, shoulder rolls x5, breathe in 4, out 6, x4.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
console.log(`wrote /output/entry.txt (${plan.length} chars)`);
