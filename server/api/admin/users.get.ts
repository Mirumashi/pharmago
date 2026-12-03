// server/api/admin/users.get.ts
import { memoryStore, dbQuery, getDbPool } from '~~/server/utils/db';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const role = query.role as string;

  const pool = await getDbPool();
  if (pool) {
    const sql = role
      ? 'SELECT * FROM users WHERE role = ? ORDER BY userid ASC'
      : 'SELECT * FROM users ORDER BY userid ASC';
    const rows = await dbQuery(sql, role ? [role] : []);
    if (rows.length > 0) {
      return {
        success: true,
        users: rows.map(({ password_hash, ...u }: any) => ({ ...u, id: u.user_id })),
        total: rows.length,
      };
    }
  }

  let list = (memoryStore.users || []).map(({ password_hash, ...u }) => u);
  if (role) {
    list = list.filter((u) => u.role === role);
  }

  return {
    success: true,
    users: list,
    total: list.length,
  };
});
