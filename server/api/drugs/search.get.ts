// server/api/drugs/search.get.ts
import { memoryStore } from '~~/server/utils/db';

export default defineEventHandler((event) => {
  const query = getQuery(event);
  const q = String(query.q || '').toLowerCase().trim();

  let results = memoryStore.drugs;
  if (q) {
    results = results.filter(
      (d) =>
        (d.name && d.name.toLowerCase().includes(q)) ||
        (d.trade_name && d.trade_name.toLowerCase().includes(q)) ||
        (d.generic_name && d.generic_name.toLowerCase().includes(q)) ||
        (d.description && d.description.toLowerCase().includes(q)) ||
        (d.indications && d.indications.toLowerCase().includes(q))
    );
  }

  return {
    success: true,
    drugs: results,
    total: results.length,
    timestamp: new Date().toISOString(),
  };
});
