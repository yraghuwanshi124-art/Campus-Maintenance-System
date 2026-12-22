const express = require("express");

const {
  createDemoStudents,
  getStudentByEnrollment,
} = require("../controllers/studentController");
const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/create-demo", protect, allowRoles("admin"), createDemoStudents);
router.get("/:enrollmentNumber", getStudentByEnrollment);

module.exports = router;
