const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Customer Service API",
    version: "1.0.0",
    description: "Microservice to manage customer data"
  },
  servers: [
    {
      url: "http://localhost:8082"
    }
  ],
  paths: {
    "/customers": {
      post: {
        summary: "Create a customer",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "phone"],
                properties: {
                  name: { type: "string" },
                  email: { type: "string" },
                  phone: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "201": {
            description: "Customer created"
          }
        }
      },
      get: {
        summary: "Get all customers",
        responses: {
          "200": {
            description: "List of customers"
          }
        }
      }
    },
    "/customers/{id}": {
      get: {
        summary: "Get customer by ID",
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
            description: "Customer found"
          },
          "404": {
            description: "Customer not found"
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
