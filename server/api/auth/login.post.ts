// server/api/auth/login.post.ts
import { memoryStore, dbQuery, getDbPool } from '~~/server/utils/db';
import { verifyPassword } from '~~/server/utils/crypto';
import type { User, UserRole } from '~~/shared/types';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { identifier, phone_number, password, role_override } = body || {};
  const rawLogin = String(identifier ?? phone_number ?? '').trim();

  const pool = await getDbPool();

  // 1. One-click demo bypass
  if (role_override) {
    let demoUser: User | undefined;
    if (pool) {
      const rows = await dbQuery<User>('SELECT * FROM users WHERE role = ? LIMIT 1', [role_override]);
      if (rows[0]) demoUser = { ...rows[0], id: rows[0].user_id };
    }
    if (!demoUser) {
      demoUser = memoryStore.users.find((u) => u.role === (role_override as UserRole));
    }
    if (demoUser) {
      const { password_hash, ...safeUser } = demoUser;
      return {
        success: true,
        user: safeUser,
        token: `demo-token-${role_override}-${Date.now()}`,
      };
    }
  }

  // 2. Identifier (username / name / phone / email) + Password matching from MySQL (with memoryStore fallback)
  if (!rawLogin) {
    throw createError({
      statusCode: 400,
      message: 'กรุณากรอกชื่อผู้ใช้ ชื่อ-นามสกุล เบอร์โทรศัพท์ หรืออีเมล',
      statusMessage: 'กรุณากรอกชื่อผู้ใช้ ชื่อ-นามสกุล เบอร์โทรศัพท์ หรืออีเมล',
    });
  }

  const cleanPhone = rawLogin.replace(/[^0-9]/g, '');
  const normalizedLogin = rawLogin.toLowerCase();
  let matchedUser: User | undefined;

  if (pool) {
    const sql = cleanPhone
      ? 'SELECT * FROM users WHERE REPLACE(phone_number, "-", "") = ? OR LOWER(username) = ? OR LOWER(name) = ? OR LOWER(userFullname) = ? OR LOWER(useremail) = ? OR LOWER(email) = ? LIMIT 1'
      : 'SELECT * FROM users WHERE LOWER(username) = ? OR LOWER(name) = ? OR LOWER(userFullname) = ? OR LOWER(useremail) = ? OR LOWER(email) = ? LIMIT 1';
    const params = cleanPhone
      ? [cleanPhone, normalizedLogin, normalizedLogin, normalizedLogin, normalizedLogin, normalizedLogin]
      : [normalizedLogin, normalizedLogin, normalizedLogin, normalizedLogin, normalizedLogin];
    const rows = await dbQuery<User>(sql, params);
    if (rows[0]) matchedUser = { ...rows[0], id: rows[0].user_id };
  }

  if (!matchedUser) {
    matchedUser = memoryStore.users.find((u) => {
      const uPhone = (u.phone_number || '').replace(/[^0-9]/g, '');
      const phoneMatch = cleanPhone.length > 0 && uPhone === cleanPhone;
      const usernameMatch = (u.username || '').trim().toLowerCase() === normalizedLogin;
      const nameMatch = (u.name || '').trim().toLowerCase() === normalizedLogin;
      const fullnameMatch = (u.userFullname || '').trim().toLowerCase() === normalizedLogin;
      const emailMatch =
        (u.useremail || '').trim().toLowerCase() === normalizedLogin ||
        (u.email || '').trim().toLowerCase() === normalizedLogin;
      return phoneMatch || usernameMatch || nameMatch || fullnameMatch || emailMatch;
    });
  }

  if (!matchedUser) {
    throw createError({
      statusCode: 401,
      message: 'ชื่อผู้ใช้ เบอร์โทรศัพท์ หรือรหัสผ่านไม่ถูกต้อง',
      statusMessage: 'ชื่อผู้ใช้ เบอร์โทรศัพท์ หรือรหัสผ่านไม่ถูกต้อง',
    });
  }

  if (matchedUser.status === 'SUSPENDED') {
    throw createError({
      statusCode: 403,
      message: 'บัญชีนี้ถูกระงับสิทธิ์การใช้งานชั่วคราว',
      statusMessage: 'บัญชีนี้ถูกระงับสิทธิ์การใช้งานชั่วคราว',
    });
  }

  const isPasswordValid = matchedUser.password_hash
    ? verifyPassword(password || '', matchedUser.password_hash)
    : (!password || password === 'Password123' || password === 'admin123');

  if (!isPasswordValid) {
    throw createError({
      statusCode: 401,
      message: 'ชื่อผู้ใช้ เบอร์โทรศัพท์ หรือรหัสผ่านไม่ถูกต้อง',
      statusMessage: 'ชื่อผู้ใช้ เบอร์โทรศัพท์ หรือรหัสผ่านไม่ถูกต้อง',
    });
  }

  const { password_hash, ...safeUser } = matchedUser;
  return {
    success: true,
    user: safeUser,
    token: `token-${safeUser.role}-${Date.now()}`,
  };
});
