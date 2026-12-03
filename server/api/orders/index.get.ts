// server/api/orders/index.get.ts
import { memoryStore } from '~~/server/utils/db';

export default defineEventHandler((event) => {
  const query = getQuery(event);
  const status = query.status as string;
  const role = query.role as string;

  let orders = [...memoryStore.orders];

  if (status) {
    orders = orders.filter((o) => o.status === status);
  }

  // Filter based on role context
  if (role === 'PHARMACIST') {
    orders = orders.filter((o) =>
      ['PENDING_PHARMACIST_REVIEW', 'PREPARING', 'READY_FOR_PICKUP'].includes(o.status)
    );
  } else if (role === 'RIDER') {
    orders = orders.filter((o) =>
      ['READY_FOR_PICKUP', 'IN_TRANSIT', 'DELIVERED'].includes(o.status)
    );
  }

  // Sort latest first
  orders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return {
    orders,
    count: orders.length,
    total: orders.length,
  };
});
