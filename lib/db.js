import { Pool } from "pg";

let pool;

// reuse single pool in dev
if (!global._pgPool) {
  global._pgPool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
}

pool = global._pgPool;

export default pool;
