import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// The plant has stopped begging and started spreading rumours.
const line = "You have watered me zero times since the housewarming, so I have started telling the other plants you died.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
