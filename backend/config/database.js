const pool = require('../config/postgrescfg')
const fs = require("fs");

const migrate = async () => {
  try {
    await pool.query('DROP TABLE IF EXISTS customers')

    await pool.query(`
        CREATE TABLE customers (
            customer_id TEXT UNIQUE PRIMARY KEY,
            client_id TEXT,
            name TEXT NOT NULL,
            avatar TEXT,
            chat_mode TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `);

    console.log("Customers table created");

    const customers = JSON.parse(
      fs.readFileSync("/home/hohuy/Desktop/my-node-app/backend/data/mock-data.json", "utf8")
    );

    for (const customer of customers) {
      await pool.query(
        `
        INSERT INTO customers (
          customer_id,
          client_id,
          name,
          avatar,
          chat_mode,
          created_at
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (customer_id) DO NOTHING
        `,
        [
          customer.customerId,
          customer.clientId,
          customer.name,
          customer.avatar,
          customer.chatMode,
          customer.createdAt,
        ]
      );
    }

    console.log(`${customers.length} customers migrated`);
  } catch (err) {
    console.error("Migration failed:", err);
  }
}

migrate()