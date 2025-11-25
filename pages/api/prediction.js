import pool from "../../lib/db";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { fullName, phone, winner } = req.body || {};

  if (!fullName || !phone || !winner) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const client = await pool.connect();

    try {
      // 0) Check if predictions are open
      const statusResult = await client.query(
        "SELECT predictions_open FROM game_status WHERE id = 1"
      );

      const statusRow = statusResult.rows[0];

      if (!statusRow || statusRow.predictions_open === false) {
        return res
          .status(403)
          .json({ message: "Predictions are closed for this match." });
      }

      // 1) Check if this phone already used
      const existing = await client.query(
        "SELECT id FROM predictions WHERE phone = $1",
        [phone]
      );

      if (existing.rows.length > 0) {
        return res
          .status(409)
          .json({ message: "This phone number has already made a prediction." });
      }

      // 2) Insert new prediction
      await client.query(
        "INSERT INTO predictions (full_name, phone, winner) VALUES ($1, $2, $3)",
        [fullName, phone, winner]
      );

      return res.status(200).json({ message: "Prediction saved successfully." });
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("Error in /api/prediction:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
}
