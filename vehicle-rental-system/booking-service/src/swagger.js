const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Booking Service API",
    version: "1.0.0",
    description: "Microservice to manage vehicle bookings"
  },
  servers: [
    {
      url: "http://localhost:8083"
    }
  ],
  paths: {
    "/bookings": {
      post: {
        summary: "Create a booking",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["customerId", "vehicleId", "startDate", "endDate"],
                properties: {
                  customerId: { type: "integer" },
                  vehicleId: { type: "integer" },
                  startDate: { type: "string", format: "date" },
                  endDate: { type: "string", format: "date" },
                  status: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "201": {
            description: "Booking created"
          }
        }
      },
      get: {
        summary: "Get all bookings",
        responses: {
          "200": {
            description: "List of bookings"
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
