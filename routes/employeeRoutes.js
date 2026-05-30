const express = require("express");
const router = express.Router();

const {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeById,
  searchEmployeeByName,
  searchEmployeeByCity,
  sortByJoiningDate,
  sortByName,
  getTotalEmployeeCount,
  getDepartmentWiseCount,
  getOldestEmployee,
  getNewestJoinedEmployee,
  filterEmployeesByDate
} = require("../controllers/employeeController");

router.get("/", getEmployees);
router.post("/", createEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);
router.get("/:id", getEmployeeById);

router.get("/search/name", searchEmployeeByName);
router.get("/search/city", searchEmployeeByCity);

router.get("/sort/joining-date", sortByJoiningDate);
router.get("/sort/name", sortByName);

router.get("/count", getTotalEmployeeCount);

router.get("/department/count", getDepartmentWiseCount);

router.get("/oldest", getOldestEmployee);

router.get("/newest", getNewestJoinedEmployee);

router.get("/filter/date", filterEmployeesByDate);

module.exports = router;