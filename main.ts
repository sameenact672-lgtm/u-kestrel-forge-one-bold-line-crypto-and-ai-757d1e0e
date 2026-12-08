import { mkdirSync, writeFileSync } from "node:fs";

const boldLine: string =
  "In 2027, AI agents will hold more working capital than most startups, and the winning chain will be the one machines trust with payroll";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", boldLine);
console.log(boldLine);
