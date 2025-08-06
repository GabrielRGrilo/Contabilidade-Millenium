const express = require("express");
const router = express.Router();
const {
  getLogsByUser,
  getAllLogs,
} = require("../controllers/auditLogsController");

router.get("/", getAllLogs);
router.get("/:userId", getLogsByUser);

module.exports = router;
