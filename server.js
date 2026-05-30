const express = require("express");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(express.json());

app.use("/employees", employeeRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});