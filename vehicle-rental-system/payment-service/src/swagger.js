const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Payment Service API",
    version: "1.0.0",
    description: "Microservice to process rental payments"
  },
  servers: [
    {
      url: "http://localhost:8084"
    }
  ],
  paths: {
    "/payments": {
      post: {
        summary: "Create a payment",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["bookingId", "amount"],
                properties: {
                  bookingId: { type: "integer" },
                  amount: { type: "number" },
                  method: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "201": {
            description: "Payment created"
          }
        }
      }
    },
    "/payments/{id}": {
      get: {
        summary: "Get payment by ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer"
            }
          }
        ],
        responses: {
          "200": {
            description: "Payment found"
          },
          "404": {
            description: "Payment not found"
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
