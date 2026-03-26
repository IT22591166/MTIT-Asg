const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger");
const bookings = require("./data/bookings");

const app = express();
const PORT = 8083;

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.post("/bookings", (req, res) => {
  const { customerId, vehicleId, startDate, endDate, status } = req.body;

  if (!customerId || !vehicleId || !startDate || !endDate) {
    return res.status(400).json({
      message: "customerId, vehicleId, startDate and endDate are required"
    });
  }

  const nextId = bookings.length ? Math.max(...bookings.map((b) => b.id)) + 1 : 1;
  const newBooking = {
    id: nextId,
    customerId: Number(customerId),
    vehicleId: Number(vehicleId),
    startDate,
    endDate,
    status: status || "PENDING"
  };

  bookings.push(newBooking);
  return res.status(201).json(newBooking);
});

app.get("/bookings", (req, res) => {
  res.json(bookings);
});

app.listen(PORT, () => {
  console.log(`Booking service is running on http://localhost:${PORT}`);
});
