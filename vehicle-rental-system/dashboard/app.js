const API_BASE = "http://localhost:8080";

const vehiclesList = document.getElementById("vehiclesList");
const responseLog = document.getElementById("responseLog");

function logResponse(title, data) {
  responseLog.textContent = `${title}\n${JSON.stringify(data, null, 2)}`;
}

async function fetchVehicles() {
  try {
    const response = await fetch(`${API_BASE}/vehicles`);
    const vehicles = await response.json();

    vehiclesList.innerHTML = "";

    if (!Array.isArray(vehicles) || vehicles.length === 0) {
      vehiclesList.textContent = "No vehicles found.";
      return;
    }

    vehicles.forEach((vehicle) => {
      const div = document.createElement("div");
      div.className = "vehicle-item";
      div.textContent = `#${vehicle.id} ${vehicle.brand} ${vehicle.model} (${vehicle.type}) | $${vehicle.dailyRate}/day | ${vehicle.available ? "Available" : "Not Available"}`;
      vehiclesList.appendChild(div);
    });
  } catch (error) {
    vehiclesList.textContent = "Failed to load vehicles. Make sure gateway and services are running.";
    logResponse("Vehicle Load Error", { message: error.message });
  }
}

document.getElementById("refreshVehiclesBtn").addEventListener("click", fetchVehicles);

document.getElementById("customerForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    name: document.getElementById("customerName").value,
    email: document.getElementById("customerEmail").value,
    phone: document.getElementById("customerPhone").value
  };

  try {
    const response = await fetch(`${API_BASE}/customers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    logResponse("Create Customer Response", data);
    event.target.reset();
  } catch (error) {
    logResponse("Create Customer Error", { message: error.message });
  }
});

document.getElementById("bookingForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    customerId: Number(document.getElementById("bookingCustomerId").value),
    vehicleId: Number(document.getElementById("bookingVehicleId").value),
    startDate: document.getElementById("bookingStartDate").value,
    endDate: document.getElementById("bookingEndDate").value
  };

  try {
    const response = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    logResponse("Create Booking Response", data);
    event.target.reset();
  } catch (error) {
    logResponse("Create Booking Error", { message: error.message });
  }
});

document.getElementById("paymentForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    bookingId: Number(document.getElementById("paymentBookingId").value),
    amount: Number(document.getElementById("paymentAmount").value),
    method: "CARD"
  };

  try {
    const response = await fetch(`${API_BASE}/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    logResponse("Payment Response", data);
    event.target.reset();
  } catch (error) {
    logResponse("Payment Error", { message: error.message });
  }
});

fetchVehicles();
