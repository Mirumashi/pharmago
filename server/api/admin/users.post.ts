// server/api/admin/users.post.ts
import { memoryStore, dbQuery } from '~~/server/utils/db';
import { createChainedHash, hashPassword } from '~~/server/utils/crypto';
import type { User, UserRole } from '~~/shared/types';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { action, user_id, new_user, status } = body;

    if (action === 'TOGGLE_STATUS') {
      const user = memoryStore.users.find((u) => u.user_id === user_id || u.id === user_id);
      if (!user) {
        throw createError({ statusCode: 404, message: 'ไม่พบผู้ใช้งาน' });
      }

      user.status = status || (user.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE');
      await dbQuery('UPDATE users SET status = ? WHERE user_id = ?', [user.status, user.user_id || user_id]);

      const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
      const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
      const logHash = createChainedHash({ action: 'TOGGLE_USER_STATUS', user_id, new_status: user.status }, prevHash);

      memoryStore.auditLogs.push({
        id: `log-${Date.now()}`,
        log_id: `log-${Date.now()}`,
        order_id: user.user_id || '',
        actor_id: 'admin-01',
        actor_name: 'ดร.ณัฐพล บริหาร (เจ้าหน้าที่ อย.)',
        action_type: 'UPDATE_USER_STATUS',
        action: 'UPDATE_USER_STATUS',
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
        message: `เปลี่ยนสถานะของ "${user.name}" เป็น ${user.status} เรียบร้อยแล้ว`,
        user,
      };
    }

    if (action === 'CREATE_USER') {
      if (!new_user || !new_user.name || !new_user.phone_number) {
        throw createError({ statusCode: 400, message: 'กรุณากรอกข้อมูลผู้ใช้งานให้ครบถ้วน' });
      }

      const id = `${new_user.role.toLowerCase().slice(0, 5)}-${Date.now().toString().slice(-4)}`;
      const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const useremail = new_user.useremail || new_user.email || `${id}@pharmago.local`;
      const username = new_user.username || id;
      const userFullname = new_user.userFullname || new_user.name;
      const allergiesArr = new_user.allergies ? new_user.allergies.split(',').map((s: string) => s.trim()).filter(Boolean) : [];
      const nextUserid = memoryStore.users.reduce((m, u) => Math.max(m, u.userid || 0), 0) + 1;
      const passwordHash = hashPassword(new_user.password || 'Password123');

      const createdUser: User = {
        id,
        user_id: id,
        userid: nextUserid,
        username,
        userFullname,
        useremail,
        usercreated_at: nowStr,
        password_hash: passwordHash,
        name: new_user.name,
        phone_number: new_user.phone_number,
        role: new_user.role as UserRole,
        license_number: new_user.license_number,
        vehicle_plate: new_user.vehicle_plate,
        allergies: allergiesArr,
        email: useremail,
        status: 'ACTIVE',
        created_at: nowStr,
      };

      memoryStore.users.push(createdUser);
      await dbQuery(
        `INSERT INTO users (user_id, username, userFullname, useremail, password_hash, name, phone_number, email, role, license_number, vehicle_plate, allergies, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVE', ?)`,
        [
          id,
          username,
          userFullname,
          useremail,
          passwordHash,
          new_user.name,
          new_user.phone_number,
          useremail,
          new_user.role,
          new_user.license_number || null,
          new_user.vehicle_plate || null,
          JSON.stringify(allergiesArr),
          nowStr,
        ]
      );

      const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
      const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
      const logHash = createChainedHash({ action: 'CREATE_USER', user: createdUser.name, role: createdUser.role }, prevHash);

      memoryStore.auditLogs.push({
        id: `log-${Date.now()}`,
        log_id: `log-${Date.now()}`,
        order_id: createdUser.user_id || '',
        actor_id: 'admin-01',
        actor_name: 'ดร.ณัฐพล บริหาร (เจ้าหน้าที่ อย.)',
        action_type: 'REGISTER_NEW_USER',
        action: 'REGISTER_NEW_USER',
        resource_target: `users/${createdUser.user_id}`,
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
        message: `เพิ่มผู้ใช้งานใหม่ "${createdUser.name}" (${createdUser.role}) เรียบร้อยแล้ว`,
        user: createdUser,
      };
    }

    throw createError({ statusCode: 400, message: 'Invalid action' });
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});
