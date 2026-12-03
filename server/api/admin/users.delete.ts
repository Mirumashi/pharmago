// server/api/admin/users.delete.ts
import { memoryStore, dbQuery } from '~~/server/utils/db';
import { createChainedHash } from '~~/server/utils/crypto';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event).catch(() => ({}));
    const query = getQuery(event);
    const user_id = (body?.user_id || query?.user_id) as string;

    if (!user_id) {
      throw createError({ statusCode: 400, message: 'กรุณาระบุ user_id ที่ต้องการลบ' });
    }

    const idx = memoryStore.users.findIndex((u) => u.user_id === user_id || u.id === user_id);
    const removedName = idx !== -1 ? memoryStore.users[idx]?.name : user_id;
    if (idx !== -1) {
      memoryStore.users.splice(idx, 1);
    }

    await dbQuery('DELETE FROM users WHERE user_id = ?', [user_id]);

    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
    const logHash = createChainedHash({ action: 'DELETE_USER', user_id }, prevHash);

    memoryStore.auditLogs.push({
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: user_id,
      actor_id: 'admin-01',
      actor_name: 'ดร.ณัฐพล บริหาร (เจ้าหน้าที่ อย.)',
      action_type: 'DELETE_USER',
      action: 'DELETE_USER',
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
      message: `ลบผู้ใช้งาน "${removedName}" เรียบร้อยแล้ว`,
    };
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});
