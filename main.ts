// The Best Meal You Ever Had — writes one sentence to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "My grandmother's rendang, eaten with my fingers on her porch in Padang the morning after my father's funeral, gravy still warm on my skin and my grief briefly, guiltily, forgotten.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
