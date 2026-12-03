// server/api/admin/users.put.ts
import { memoryStore, dbQuery } from '~~/server/utils/db';
import { createChainedHash, hashPassword } from '~~/server/utils/crypto';
import type { UserRole } from '~~/shared/types';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const {
      user_id,
      username,
      name,
      userFullname,
      phone_number,
      email,
      useremail,
      password,
      role,
      license_number,
      vehicle_plate,
      allergies,
    } = body || {};

    if (!user_id || !name || !phone_number) {
      throw createError({ statusCode: 400, message: 'กรุณาระบุ user_id, ชื่อ และเบอร์โทรศัพท์ให้ครบถ้วน' });
    }

    const finalEmail = useremail || email || `${user_id}@pharmago.local`;
    const finalFullname = userFullname || name;
    const newPasswordHash = password ? hashPassword(password) : null;
    const allergiesArr = Array.isArray(allergies)
      ? allergies
      : typeof allergies === 'string'
        ? allergies.split(',').map((s: string) => s.trim()).filter(Boolean)
        : [];

    const user = memoryStore.users.find((u) => u.user_id === user_id || u.id === user_id);
    if (user) {
      user.username = username || user.username;
      user.name = name;
      user.userFullname = finalFullname;
      user.phone_number = phone_number;
      user.email = finalEmail;
      user.useremail = finalEmail;
      if (newPasswordHash) user.password_hash = newPasswordHash;
      user.role = (role as UserRole) || user.role;
      user.license_number = license_number || undefined;
      user.vehicle_plate = vehicle_plate || undefined;
      user.allergies = allergiesArr;
    }

    if (newPasswordHash) {
      await dbQuery(
        `UPDATE users
         SET username = ?, userFullname = ?, useremail = ?, password_hash = ?, name = ?, phone_number = ?, email = ?,
             role = ?, license_number = ?, vehicle_plate = ?, allergies = ?
         WHERE user_id = ?`,
        [
          username || null,
          finalFullname,
          finalEmail,
          newPasswordHash,
          name,
          phone_number,
          finalEmail,
          role || 'CUSTOMER',
          license_number || null,
          vehicle_plate || null,
          JSON.stringify(allergiesArr),
          user_id,
        ]
      );
    } else {
      await dbQuery(
        `UPDATE users
         SET username = ?, userFullname = ?, useremail = ?, name = ?, phone_number = ?, email = ?,
             role = ?, license_number = ?, vehicle_plate = ?, allergies = ?
         WHERE user_id = ?`,
        [
          username || null,
          finalFullname,
          finalEmail,
          name,
          phone_number,
          finalEmail,
          role || 'CUSTOMER',
          license_number || null,
          vehicle_plate || null,
          JSON.stringify(allergiesArr),
          user_id,
        ]
      );
    }

    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
    const logHash = createChainedHash({ action: 'UPDATE_USER', user_id, name }, prevHash);

    memoryStore.auditLogs.push({
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: user_id,
      actor_id: 'admin-01',
      actor_name: 'ดร.ณัฐพล บริหาร (เจ้าหน้าที่ อย.)',
      action_type: 'UPDATE_USER',
      action: 'UPDATE_USER',
      resource_target: `users/${user_id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: '127.0.0.1',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    });

    return {
      success: true,
      message: `แก้ไขข้อมูลผู้ใช้งาน "${name}" เรียบร้อยแล้ว`,
      user,
    };
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});
