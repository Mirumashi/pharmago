// server/api/auth/register.post.ts
import { memoryStore, dbQuery, getDbPool } from '~~/server/utils/db';
import { createChainedHash, hashPassword } from '~~/server/utils/crypto';
import type { User, UserRole } from '~~/shared/types';

const ALLOWED_SIGNUP_ROLES: UserRole[] = ['CUSTOMER', 'PHARMACIST', 'RIDER'];

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const {
    username: rawUsername,
    name: rawName,
    phone_number: rawPhone,
    password,
    email: rawEmail,
    allergies: rawAllergies,
    role: rawRole,
    license_number,
    vehicle_plate,
  } = body || {};

  const name = String(rawName || '').trim();
  const phone_number = String(rawPhone || '').trim();
  const cleanPhone = phone_number.replace(/[^0-9]/g, '');
  const usernameInput = String(rawUsername || '').trim();
  const emailInput = String(rawEmail || '').trim();

  if (!name || !cleanPhone || !password) {
    throw createError({
      statusCode: 400,
      message: 'กรุณากรอกชื่อ-นามสกุล เบอร์โทรศัพท์ และรหัสผ่านให้ครบถ้วน',
    });
  }

  if (String(password).length < 4) {
    throw createError({
      statusCode: 400,
      message: 'รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร',
    });
  }

  const role: UserRole = ALLOWED_SIGNUP_ROLES.includes(rawRole) ? rawRole : 'CUSTOMER';
  const pool = await getDbPool();

  // Check duplicates in MySQL if connected
  if (pool) {
    const existingRows = await dbQuery<User>(
      usernameInput
        ? 'SELECT user_id FROM users WHERE REPLACE(phone_number, "-", "") = ? OR LOWER(username) = ? LIMIT 1'
        : 'SELECT user_id FROM users WHERE REPLACE(phone_number, "-", "") = ? LIMIT 1',
      usernameInput ? [cleanPhone, usernameInput.toLowerCase()] : [cleanPhone]
    );
    if (existingRows.length > 0) {
      throw createError({
        statusCode: 409,
        message: 'เบอร์โทรศัพท์หรือชื่อผู้ใช้นี้ถูกใช้งานแล้ว',
      });
    }
  }

  // Check duplicates in memoryStore
  const duplicateInMemory = memoryStore.users.find((u) => {
    const uPhone = (u.phone_number || '').replace(/[^0-9]/g, '');
    const phoneMatch = uPhone === cleanPhone;
    const usernameMatch = usernameInput && (u.username || '').trim().toLowerCase() === usernameInput.toLowerCase();
    return phoneMatch || usernameMatch;
  });

  if (duplicateInMemory) {
    throw createError({
      statusCode: 409,
      message: 'เบอร์โทรศัพท์หรือชื่อผู้ใช้นี้ถูกใช้งานแล้ว',
    });
  }

  const id = `${role.toLowerCase().slice(0, 5)}-${Date.now().toString().slice(-6)}`;
  const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
  const username = usernameInput || id;
  const useremail = emailInput || `${id}@pharmago.local`;
  const allergiesArr = Array.isArray(rawAllergies)
    ? rawAllergies.map((s: any) => String(s).trim()).filter(Boolean)
    : typeof rawAllergies === 'string'
      ? rawAllergies.split(',').map((s) => s.trim()).filter(Boolean)
      : [];
  const nextUserid = memoryStore.users.reduce((m, u) => Math.max(m, u.userid || 0), 0) + 1;
  const passwordHash = hashPassword(String(password));

  const createdUser: User = {
    id,
    user_id: id,
    userid: nextUserid,
    username,
    userFullname: name,
    useremail,
    usercreated_at: nowStr,
    password_hash: passwordHash,
    name,
    phone_number,
    role,
    license_number: role === 'PHARMACIST' ? String(license_number || '').trim() || undefined : undefined,
    vehicle_plate: role === 'RIDER' ? String(vehicle_plate || '').trim() || undefined : undefined,
    allergies: allergiesArr,
    email: useremail,
    status: 'ACTIVE',
    created_at: nowStr,
  };

  memoryStore.users.push(createdUser);

  if (pool) {
    await dbQuery(
      `INSERT INTO users (user_id, username, userFullname, useremail, password_hash, name, phone_number, email, role, license_number, vehicle_plate, allergies, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVE', ?)`,
      [
        id,
        username,
        name,
        useremail,
        passwordHash,
        name,
        phone_number,
        useremail,
        role,
        createdUser.license_number || null,
        createdUser.vehicle_plate || null,
        JSON.stringify(allergiesArr),
        nowStr,
      ]
    );
  }

  const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
  const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
  const logHash = createChainedHash({ action: 'SELF_REGISTER', user: createdUser.name, role: createdUser.role }, prevHash);

  memoryStore.auditLogs.push({
    id: `log-${Date.now()}`,
    log_id: `log-${Date.now()}`,
    order_id: createdUser.user_id || '',
    actor_id: createdUser.user_id || id,
    actor_name: createdUser.name,
    actor_role: createdUser.role,
    action_type: 'REGISTER_NEW_USER',
    action: 'REGISTER_NEW_USER',
    resource_target: `users/${createdUser.user_id}`,
    details: `สมัครสมาชิกใหม่ (${createdUser.username}) บทบาท ${createdUser.role}`,
    payload_hash: logHash,
    sha256_hash: logHash,
    prev_hash: prevHash,
    previous_hash: prevHash,
    ip_address: '127.0.0.1',
    created_at: nowStr,
    timestamp: nowStr,
  });

  const { password_hash, ...safeUser } = createdUser;
  return {
    success: true,
    message: 'สมัครสมาชิกสำเร็จ',
    user: safeUser,
    token: `token-${safeUser.role}-${Date.now()}`,
  };
});
