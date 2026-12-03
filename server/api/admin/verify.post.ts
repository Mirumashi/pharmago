// server/api/admin/verify.post.ts
import { memoryStore, dbQuery } from '~~/server/utils/db';
import { createChainedHash } from '~~/server/utils/crypto';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { type, id, status, remarks = 'ตรวจสอบเอกสารถูกต้องตามเกณฑ์ อย.' } = body;

    let targetName = '';

    if (type === 'PHARMACY') {
      const pharmacy = memoryStore.pharmacies.find((p: any) => p.pharmacy_id === id || p.id === id);
      if (pharmacy) {
        pharmacy.is_verified = status === 'VERIFIED';
        targetName = pharmacy.name;
      }
    }

    // Append to audit trail
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
    const logHash = createChainedHash({ type, id, status, remarks }, prevHash);

    const auditEntry = {
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: id,
      actor_id: 'admin-01',
      actor_name: 'Admin#001 (อย.)',
      action_type: `VERIFY_${type}_LICENSE`,
      action: `VERIFY_${type}_LICENSE`,
      resource_target: `${type.toLowerCase()}s/${id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: '127.0.0.1',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };

    memoryStore.auditLogs.push(auditEntry);

    return {
      success: true,
      message: `อนุมัติและยืนยันสิทธิ์ ${targetName || id} เรียบร้อยแล้ว`,
      is_verified: status === 'VERIFIED',
    };
  } catch (error: any) {
    throw createError({ statusCode: 500, message: error.message });
  }
});
