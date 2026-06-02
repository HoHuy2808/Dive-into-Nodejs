const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'postgres',
  database: 'customer',
});

async function findAll(params = {}) {
  const {
    page = 1,
    limit = 10,
    search,
    clientId,
    chatMode,
  } = params;

  const values = [];
  const conditions = [];

  if (search) {
    values.push(`%${search.toLowerCase()}%`);
    conditions.push(`name_search LIKE $${values.length}`);
  }

  if (clientId) {
    values.push(clientId);
    conditions.push(`client_id = $${values.length}`);
  }

  if (chatMode) {
    values.push(chatMode);
    conditions.push(`chat_mode = $${values.length}`);
  }

  let query = `
    SELECT *
    FROM customers
  `;

  if (conditions.length) {
    query += ` WHERE ${conditions.join(' AND ')}`;
  }

  values.push(limit);
  values.push((page - 1) * limit);

  query += `
    ORDER BY created_at DESC
    LIMIT $${values.length - 1}
    OFFSET $${values.length}
  `;

  const result = await pool.query(query, values);

  return result.rows;
}

module.exports = {
  pool,
  findAll,
};