// server/api/db/status.get.ts
import { checkDbConnection, memoryStore } from '~~/server/utils/db';

export default defineEventHandler(async () => {
  const status = await checkDbConnection();
  return {
    ...status,
    counts: {
      drugs: memoryStore.drugs.length,
      orders: memoryStore.orders.length,
      auditLogs: memoryStore.auditLogs.length,
    },
    timestamp: new Date().toISOString(),
  };
});
