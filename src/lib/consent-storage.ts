import { promises as fs } from "fs";
import path from "path";
import type { ConsentRecord } from "./validation";

const CONSENT_DIR = path.join(process.cwd(), "data", "consent-records");

export async function saveConsentRecord(record: ConsentRecord): Promise<void> {
  try {
    await fs.mkdir(CONSENT_DIR, { recursive: true });
    const filename = `consent-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`;
    const filepath = path.join(CONSENT_DIR, filename);
    await fs.writeFile(filepath, JSON.stringify(record, null, 2), "utf-8");
  } catch {
    // Non-blocking: consent storage failure should not break user flow
  }
}
