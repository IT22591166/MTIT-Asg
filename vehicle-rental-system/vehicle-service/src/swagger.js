const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Vehicle Service API",
    version: "1.0.0",
    description: "Microservice to manage vehicle details and availability"
  },
  servers: [
    {
      url: "http://localhost:8081"
    }
  ],
  paths: {
    "/vehicles": {
      get: {
        summary: "Get all vehicles",
        responses: {
          "200": {
            description: "List of vehicles"
          }
        }
      },
      post: {
        summary: "Create a new vehicle",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["brand", "model", "type", "dailyRate"],
                properties: {
                  brand: { type: "string" },
                  model: { type: "string" },
                  type: { type: "string" },
                  dailyRate: { type: "number" },
                  available: { type: "boolean" }
                }
              }
            }
          }
        },
        responses: {
          "201": {
            description: "Vehicle created"
          }
        }
      }
    },
    "/vehicles/{id}/availability": {
      put: {
        summary: "Update vehicle availability",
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
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["available"],
                properties: {
                  available: { type: "boolean" }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Vehicle availability updated"
          },
          "404": {
            description: "Vehicle not found"
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
