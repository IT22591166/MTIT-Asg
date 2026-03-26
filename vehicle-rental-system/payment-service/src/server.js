const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger");
const payments = require("./data/payments");

const app = express();
const PORT = 8084;

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.post("/payments", (req, res) => {
  const { bookingId, amount, method } = req.body;

  if (!bookingId || amount === undefined) {
    return res.status(400).json({ message: "bookingId and amount are required" });
  }

  const nextId = payments.length ? Math.max(...payments.map((p) => p.id)) + 1 : 1;
  const newPayment = {
    id: nextId,
    bookingId: Number(bookingId),
    amount: Number(amount),
    method: method || "CARD",
    status: "PAID",
    paidAt: new Date().toISOString()
  };

  payments.push(newPayment);
  return res.status(201).json(newPayment);
});

app.get("/payments/:id", (req, res) => {
  const paymentId = Number(req.params.id);
  const payment = payments.find((item) => item.id === paymentId);

  if (!payment) {
    return res.status(404).json({ message: "Payment not found" });
  }

  return res.json(payment);
});

app.listen(PORT, () => {
  console.log(`Payment service is running on http://localhost:${PORT}`);
});
