import pool from "../../lib/db";

export default async function handler(req, res) {
  try {
    const client = await pool.connect();

    try {
      const result = await client.query(
        "SELECT predictions_open FROM game_status WHERE id = 1"
      );

      const row = result.rows[0];

      // If no row found, assume open = true (you can change this if you want)
      const isOpen = row ? row.predictions_open === true : true;

      return res.status(200).json({ predictionsOpen: isOpen });
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("Error in /api/status:", err);
    return res.status(500).json({ predictionsOpen: false });
  }
}
