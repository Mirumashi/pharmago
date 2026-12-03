// server/api/orders/[id].patch.ts
import { memoryStore } from '~~/server/utils/db';
import { createChainedHash } from '~~/server/utils/crypto';

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id');
    const body = await readBody(event).catch(() => ({}));
    const { status, action, rider_id, proof_image_url } = body;

    const orderIndex = memoryStore.orders.findIndex((o: any) => o.order_id === id || o.id === id);
    if (orderIndex === -1) {
      throw createError({ statusCode: 404, message: 'Order not found' });
    }

    const order = memoryStore.orders[orderIndex];
    let nextStatus = status;

    if (action === 'PAY') {
      if (order.max_tier === 1) {
        nextStatus = 'PREPARING';
      } else {
        nextStatus = 'PENDING_PHARMACIST_REVIEW';
      }
    } else if (action === 'RIDER_ACCEPT') {
      nextStatus = 'IN_TRANSIT';
      order.rider_id = rider_id || 'rider-01';
      order.rider_name = 'นายสมศักดิ์ ไรเดอร์';
      order.rider_plate = '1กข-999 กทม';
    } else if (action === 'DELIVER') {
      nextStatus = 'DELIVERED';
      if (proof_image_url) order.proof_image_url = proof_image_url;
    }

    if (nextStatus) {
      order.status = nextStatus;
    }

    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
    const logHash = createChainedHash(
      { order_id: id, previous_status: order.status, new_status: nextStatus, action },
      prevHash
    );

    memoryStore.auditLogs.push({
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: id,
      actor_id: rider_id || 'system',
      actor_name: action === 'RIDER_ACCEPT' ? 'Rider#01 (สมศักดิ์)' : 'System/Actor',
      action_type: `ORDER_${nextStatus}`,
      action: `ORDER_${nextStatus}`,
      resource_target: `orders/${id}`,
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
      order,
      audit_hash: logHash,
    };
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});
