// server/api/orders/[id].get.ts
import { memoryStore } from '~~/server/utils/db';

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');
  const order = memoryStore.orders.find((o: any) => o.id === id || o.order_id === id);

  if (!order) {
    throw createError({
      statusCode: 404,
      statusMessage: `ไม่พบคำสั่งซื้อหมายเลข ${id}`,
    });
  }

  return {
    success: true,
    order,
  };
});
