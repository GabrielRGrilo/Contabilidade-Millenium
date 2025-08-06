const express = require("express");
const userManagementController = require("../controllers/usersManagementController");
const router = express.Router();

router.get("/", userManagementController.getAllUsers);
router.get("/active", userManagementController.getActiveUsers);
router.get("/inactive", userManagementController.getInactiveUsers);
router.post("/register", userManagementController.registerUser);
router.put("/:id", userManagementController.updateUser);
router.put("/:id/inactivate", userManagementController.inactivateUser);
router.post("/:id/activate", userManagementController.activateUser);
router.post("/testar-email", userManagementController.testarEnvioEmail);
router.post("/:id/resend-password", userManagementController.resendPasswordEmail);


module.exports = router;
