const express = require("express");
const { protect, adminOnly} = require("../middlewares/authMiddleware");
const { exportTaskReport, exportUserReport } = require("../controllers/reportController");

const router = express.Router();

router.get("/export/tasks", protect, adminOnly, exportTaskReport) // Export all task as Excel/PDF

router.get("/exports/users", protect, adminOnly, exportUserReport) // Export user-task reports

module.exports = router;
