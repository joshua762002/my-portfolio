import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { ContactInquiry } from '../types.js';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

export async function readInquiries(): Promise<ContactInquiry[]> {
  try {
    const raw = await readFile(INQUIRIES_FILE, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactInquiry[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

export async function saveInquiry(inquiry: ContactInquiry): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const existing = await readInquiries();
  existing.push(inquiry);
  await writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}
