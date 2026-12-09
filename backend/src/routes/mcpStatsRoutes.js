
const express = require("express");
const router = express.Router();

const db = require("../config/db");
const requireMcpServiceToken =
  require("../middleware/requireMcpServiceToken");

router.use(requireMcpServiceToken);

// Service 1: Total students
router.get("/students", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT COUNT(*) AS total FROM students_master"
    );

    return res.json({
      success: true,
      total_students: Number(result.rows[0].total)
    });
  } catch (error) {
    console.error("MCP student count error:", error);

    return res.status(500).json({
      success: false,
      error: "Unable to fetch student count."
    });
  }
});

// Service 2: Total faculty
router.get("/faculty", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (
          WHERE is_active = 1
        ) AS active
      FROM faculty_accounts
    `);

    return res.json({
      success: true,
      total_faculty: Number(result.rows[0].total),
      active_faculty: Number(result.rows[0].active)
    });
  } catch (error) {
    console.error("MCP faculty count error:", error);

    return res.status(500).json({
      success: false,
      error: "Unable to fetch faculty count."
    });
  }
});

module.exports = router;
