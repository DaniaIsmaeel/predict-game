import pool from "../../lib/db";

export default async function handler(req, res) {
  try {
    const client = await pool.connect();

    try {
      const result = await client.query("SELECT NOW() as now");
      console.log("DB test result:", result.rows[0]);
      return res
        .status(200)
        .json({ ok: true, now: result.rows[0].now });
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("DB test error:", err);
    return res
      .status(500)
      .json({ ok: false, error: err.message });
  }
}
