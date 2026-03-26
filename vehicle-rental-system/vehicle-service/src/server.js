const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger");
const vehicles = require("./data/vehicles");

const app = express();
const PORT = 8081;

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/vehicles", (req, res) => {
  res.json(vehicles);
});

app.post("/vehicles", (req, res) => {
  const { brand, model, type, dailyRate, available } = req.body;

  if (!brand || !model || !type || dailyRate === undefined) {
    return res.status(400).json({ message: "brand, model, type and dailyRate are required" });
  }

  const nextId = vehicles.length ? Math.max(...vehicles.map((v) => v.id)) + 1 : 1;
  const newVehicle = {
    id: nextId,
    brand,
    model,
    type,
    dailyRate,
    available: available === undefined ? true : Boolean(available)
  };

  vehicles.push(newVehicle);
  return res.status(201).json(newVehicle);
});

app.put("/vehicles/:id/availability", (req, res) => {
  const vehicleId = Number(req.params.id);
  const { available } = req.body;

  if (typeof available !== "boolean") {
    return res.status(400).json({ message: "available must be a boolean" });
  }

  const vehicle = vehicles.find((item) => item.id === vehicleId);

  if (!vehicle) {
    return res.status(404).json({ message: "Vehicle not found" });
  }

  vehicle.available = available;
  return res.json(vehicle);
});

app.listen(PORT, () => {
  console.log(`Vehicle service is running on http://localhost:${PORT}`);
});
