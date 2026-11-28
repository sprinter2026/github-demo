import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { seed } from './seed.js';

const DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
const FILE = path.join(DIR, 'db.json');
let db;

export function hashPassword(pw, salt = crypto.randomBytes(16).toString('hex')) {
  const h = crypto.scryptSync(pw, salt, 32).toString('hex');
  return `${salt}:${h}`;
}
export function verifyPassword(pw, stored) {
  const [salt, h] = stored.split(':');
  const t = crypto.scryptSync(pw, salt, 32);
  const hb = Buffer.from(h, 'hex');
  return hb.length === t.length && crypto.timingSafeEqual(hb, t);
}
export const uid = (p) => p + crypto.randomBytes(5).toString('hex');

export function load() {
  fs.mkdirSync(DIR, { recursive: true });
  if (fs.existsSync(FILE)) db = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  else { db = seed(hashPassword, uid); save(); }
  return db;
}
export function save() {
  const tmp = FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, FILE);
}
export const get = () => db;
