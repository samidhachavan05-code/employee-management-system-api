const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../employees.json");

const readData = () => {
  return JSON.parse(fs.readFileSync(filePath));
};

const writeData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// GET ALL
const getEmployees = (req, res) => {
  res.json(readData());
};

// CREATE
const createEmployee = (req, res) => {
  const employees = readData();

  employees.push(req.body);

  writeData(employees);

  res.status(201).json({
    message: "Employee Created",
    employee: req.body
  });
};

// UPDATE
const updateEmployee = (req, res) => {
  const employees = readData();

  const id = parseInt(req.params.id);

  const index = employees.findIndex(
    emp => emp.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  employees[index] = {
    ...employees[index],
    ...req.body
  };

  writeData(employees);

  res.json({
    message: "Employee Updated",
    employee: employees[index]
  });
};

// DELETE
const deleteEmployee = (req, res) => {
  const employees = readData();

  const id = parseInt(req.params.id);

  const result = employees.filter(
    emp => emp.id !== id
  );

  writeData(result);

  res.json({
    message: "Employee Deleted"
  });
};

// GET BY ID
const getEmployeeById = (req, res) => {
  const employees = readData();

  const employee = employees.find(
    emp => emp.id == req.params.id
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.json(employee);
};

// TASK 1
const searchEmployeeByName = (req, res) => {
  const employees = readData();

  const { name } = req.query;

  const result = employees.filter(emp =>
    emp.name.toLowerCase().includes(name.toLowerCase())
  );

  res.json(result);
};

// TASK 2
const searchEmployeeByCity = (req, res) => {
  const employees = readData();

  const { city } = req.query;

  const result = employees.filter(emp =>
    emp.address.toLowerCase() === city.toLowerCase()
  );

  res.json(result);
};

// TASK 3
const sortByJoiningDate = (req, res) => {
  const employees = readData();

  const result = [...employees].sort(
    (a, b) =>
      new Date(a.joiningDate) -
      new Date(b.joiningDate)
  );

  res.json(result);
};

// TASK 4
const sortByName = (req, res) => {
  const employees = readData();

  const result = [...employees].sort(
    (a, b) => a.name.localeCompare(b.name)
  );

  res.json(result);
};

// TASK 5
const getTotalEmployeeCount = (req, res) => {
  const employees = readData();

  res.json({
    totalEmployees: employees.length
  });
};

// TASK 6
const getDepartmentWiseCount = (req, res) => {
  const employees = readData();

  const result = {};

  employees.forEach(emp => {
    result[emp.department] =
      (result[emp.department] || 0) + 1;
  });

  res.json(result);
};

// TASK 7
const getOldestEmployee = (req, res) => {
  const employees = readData();

  const oldest = employees.reduce(
    (old, current) =>
      new Date(old.dateOfBirth) <
      new Date(current.dateOfBirth)
        ? old
        : current
  );

  res.json(oldest);
};

// TASK 8
const getNewestJoinedEmployee = (req, res) => {
  const employees = readData();

  const newest = employees.reduce(
    (newEmp, current) =>
      new Date(newEmp.joiningDate) >
      new Date(current.joiningDate)
        ? newEmp
        : current
  );

  res.json(newest);
};

// TASK 9
const filterEmployeesByDate = (req, res) => {
  const employees = readData();

  const { start, end } = req.query;

  const result = employees.filter(emp => {
    const joiningDate =
      new Date(emp.joiningDate);

    return (
      joiningDate >= new Date(start) &&
      joiningDate <= new Date(end)
    );
  });

  res.json(result);
};

module.exports = {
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
};