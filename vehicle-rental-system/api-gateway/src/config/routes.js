const routes = [
  {
    path: "/vehicles",
    target: "http://localhost:8081",
    description: "Vehicle service routes"
  },
  {
    path: "/customers",
    target: "http://localhost:8082",
    description: "Customer service routes"
  },
  {
    path: "/bookings",
    target: "http://localhost:8083",
    description: "Booking service routes"
  },
  {
    path: "/payments",
    target: "http://localhost:8084",
    description: "Payment service routes"
  }
];

module.exports = routes;
