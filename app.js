import express from "express";
import employees, {
  getEmployee,
  getEmployees,
  getRandomEmployee,
} from "#db/employees";

const app = express();

export default app;
/** / sends "Hello employees!" */
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

/** /employees sends the array of employees */
app.get("/employees", (req, res) => {
  const employees = getEmployees();
  res.send(employees);
});

app.get("/employees/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

/** /employees/:id sends employee with the given id
 */
app.get("/employees/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployee(+id);

  if (!employee) {
    return res.status(404).send("Employee not found.");
  }

  res.send(employee);
});
