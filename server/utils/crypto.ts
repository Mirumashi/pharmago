// server/utils/crypto.ts
import crypto from 'node:crypto';

/**
 * Calculates SHA-256 hash of any object or string
 */
export function sha256(data: any): string {
  const content = typeof data === 'string' ? data : JSON.stringify(data);
  return crypto.createHash('sha256').update(content).digest('hex');
}

/**
 * Creates an immutable audit log payload hash chained to previous log hash
 */
export function createChainedHash(
  payload: Record<string, any>,
  previousHash: string = 'GENESIS'
): string {
  const combined = `${previousHash}|${JSON.stringify(payload)}`;
  return sha256(combined);
}

/**
 * Verify integrity of a chain of audit logs
 */
export function verifyAuditChain(
  logs: Array<{ payload_hash?: string; sha256_hash?: string; prev_hash?: string; previous_hash?: string; [key: string]: any }>
): {
  isValid: boolean;
  brokenIndex?: number;
} {
  for (let i = 0; i < logs.length; i++) {
    const current = logs[i];
    const currPrev = current.prev_hash || current.previous_hash || '';
    if (i === 0) {
      if (currPrev && currPrev !== 'GENESIS' && currPrev !== '00000000000000000000000000000000') {
        return { isValid: false, brokenIndex: 0 };
      }
    } else {
      const prev = logs[i - 1];
      const prevHash = prev.payload_hash || prev.sha256_hash || '';
      if (currPrev && currPrev !== prevHash) {
        return { isValid: false, brokenIndex: i };
      }
    }
  }
  return { isValid: true };
}

export function calculateHash(
  previousHash: string,
  timestamp: string,
  orderId: string,
  action: string,
  actor: string,
  details: string
): string {
  const data = `${previousHash}|${timestamp}|${orderId}|${action}|${actor}|${details}`;
  return crypto.createHash('sha256').update(data).digest('hex');
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}
