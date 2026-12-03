import { memoryStore } from '~~/server/utils/db';
import { createChainedHash } from '~~/server/utils/crypto';

export default defineEventHandler(async (event) => {
  const method = getMethod(event);
  if (method !== 'POST' && method !== 'PATCH') {
    throw createError({ statusCode: 405, message: 'Method Not Allowed' });
  }

  try {
    const id = getRouterParam(event, 'id');
    const body = await readBody(event).catch(() => ({}));
    const {
      pharmacist_id = 'pharm-01',
      action = 'APPROVE',
      dosage_instructions = 'รับประทานครั้งละ 1 เม็ด หลังอาหาร เช้า-เย็น ติดต่อกันจนหมด',
      rejection_reason,
    } = body;

    const order = memoryStore.orders.find((o: any) => o.order_id === id || o.id === id);
    if (!order) {
      throw createError({ statusCode: 404, message: `ไม่พบคำสั่งซื้อหมายเลข ${id}` });
    }

    if (action === 'APPROVE') {
      order.status = 'PREPARING';
      order.dosage_instructions = dosage_instructions;
      order.pharmacist_license_signature = `ภ.12345-PHORNTHIP-${Date.now()}`;

      // Deduct stock
      if (order.items) {
        for (const item of order.items) {
          const drug = memoryStore.drugs.find((d: any) => d.drug_id === item.drug_id || d.id === item.drug_id);
          if (drug) {
            if (drug.stock_quantity !== undefined) drug.stock_quantity = Math.max(0, drug.stock_quantity - item.quantity);
            if (drug.stock_qty !== undefined) drug.stock_qty = Math.max(0, drug.stock_qty - item.quantity);
            if (drug.stock !== undefined) drug.stock = Math.max(0, drug.stock - item.quantity);
          }
        }
      }
    } else if (action === 'READY_FOR_PICKUP') {
      order.status = 'READY_FOR_PICKUP';
    } else if (action === 'REJECT') {
      order.status = 'CANCELLED';
    }

    // Immutable Audit Log
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
    const logHash = createChainedHash(
      { order_id: id, pharmacist_id, action, dosage_instructions, rejection_reason },
      prevHash
    );

    const auditEntry: any = {
      log_id: `log-${Date.now()}`,
      id: `log-${Date.now()}`,
      actor_id: pharmacist_id,
      actor_name: 'Pharm#102 (ภญ.พรทิพย์)',
      action_type: action === 'APPROVE' ? 'APPROVE_PRESCRIPTION' : `PHARMACY_${action}`,
      resource_target: `orders/${id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: '127.0.0.1',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };

    memoryStore.auditLogs.push(auditEntry);

    return {
      success: true,
      order_id: id,
      status: order.status,
      dosage_instructions: order.dosage_instructions,
      audit_hash: logHash,
      updated_at: new Date().toISOString(),
    };
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});
