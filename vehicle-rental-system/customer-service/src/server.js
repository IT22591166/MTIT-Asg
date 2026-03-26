const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger");
const customers = require("./data/customers");

const app = express();
const PORT = 8082;

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.post("/customers", (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ message: "name, email and phone are required" });
  }

  const nextId = customers.length ? Math.max(...customers.map((c) => c.id)) + 1 : 1;
  const newCustomer = {
    id: nextId,
    name,
    email,
    phone
  };

  customers.push(newCustomer);
  return res.status(201).json(newCustomer);
});

app.get("/customers", (req, res) => {
  res.json(customers);
});

app.get("/customers/:id", (req, res) => {
  const customerId = Number(req.params.id);
  const customer = customers.find((item) => item.id === customerId);

  if (!customer) {
    return res.status(404).json({ message: "Customer not found" });
  }

  return res.json(customer);
});

app.listen(PORT, () => {
  console.log(`Customer service is running on http://localhost:${PORT}`);
});
