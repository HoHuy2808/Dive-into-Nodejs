const pool = require('../config/postgrescfg');

const getCustomers = async () => {
  const result = await pool.query('SELECT * FROM customers');
  return result.rows;
};

const addCustomer = async (customer_id, client_id, name, chat_mode) => {
  const result = await pool.query(
    `INSERT INTO customers (customer_id, client_id, name, chat_mode)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (customer_id) DO NOTHING
    `,
    [customer_id, client_id, name, chat_mode]
  );
  return result
};

const updateCustomer = async (client_id, name, chat_mode, customer_id) => {
  const result = await pool.query(
    ` UPDATE customers
    SET client_id = $1,
        name = $2,
        chat_mode = $3
    WHERE customer_id = $4;
    `,
    [client_id, name, chat_mode, customer_id]
  )
  return result
}

const deleteCustomer = async (customer_id) => {
  const result = await pool.query(
    `DELETE FROM customers
    WHERE customer_id = $1
    `,
    [customer_id]
  )
  return result
}

module.exports = {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
};