const express = require("express");
const cors = require("cors");

// Compatibility shim for Node.js DEP0060 warning emitted by transitive http-proxy.
const util = require("util");
util._extend = Object.assign;

const { createProxyMiddleware } = require("http-proxy-middleware");
const routes = require("./config/routes");

const app = express();
const PORT = Number(process.env.PORT) || 8080;

app.use(cors());
app.use(express.json());

routes.forEach((route) => {
  app.use(
    route.path,
    createProxyMiddleware({
      target: route.target,
      changeOrigin: true,
      pathRewrite: (path, req) => `${req.baseUrl}${path}`,
      logLevel: "warn"
    })
  );
});

app.get("/", (req, res) => {
  res.json({
    message: "Vehicle Rental System API Gateway",
    gatewayPort: PORT,
    routes,
    apiDocsExample: {
      vehicleService: "http://localhost:8081/api-docs",
      customerService: "http://localhost:8082/api-docs",
      bookingService: "http://localhost:8083/api-docs",
      paymentService: "http://localhost:8084/api-docs"
    }
  });
});

app.listen(PORT, () => {
  console.log(`API Gateway is running on http://localhost:${PORT}`);
});
