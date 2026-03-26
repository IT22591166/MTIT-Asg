# Vehicle Rental System - Microservices (Node.js + Express)

This project contains 4 independent microservices, an API Gateway, and a simple dashboard frontend.

## Folder Structure

```text
vehicle-rental-system/
|-- vehicle-service/
|   |-- package.json
|   `-- src/
|       |-- server.js
|       |-- swagger.js
|       `-- data/
|           `-- vehicles.js
|-- customer-service/
|   |-- package.json
|   `-- src/
|       |-- server.js
|       |-- swagger.js
|       `-- data/
|           `-- customers.js
|-- booking-service/
|   |-- package.json
|   `-- src/
|       |-- server.js
|       |-- swagger.js
|       `-- data/
|           `-- bookings.js
|-- payment-service/
|   |-- package.json
|   `-- src/
|       |-- server.js
|       |-- swagger.js
|       `-- data/
|           `-- payments.js
|-- api-gateway/
|   |-- package.json
|   `-- src/
|       |-- server.js
|       `-- config/
|           `-- routes.js
|-- dashboard/
|   |-- index.html
|   |-- styles.css
|   `-- app.js
`-- README.md
```

## Services and Ports

- API Gateway: `http://localhost:8080`
- Vehicle Service: `http://localhost:8081`
- Customer Service: `http://localhost:8082`
- Booking Service: `http://localhost:8083`
- Payment Service: `http://localhost:8084`

## Install Commands

Run these commands in separate terminals (one time setup):

```bash
cd vehicle-service
npm install

cd ../customer-service
npm install

cd ../booking-service
npm install

cd ../payment-service
npm install

cd ../api-gateway
npm install
```

## Run Instructions (Step by Step)

Open 5 terminals from the `vehicle-rental-system` folder.

1. Start Vehicle Service

```bash
cd vehicle-service
npm start
```

2. Start Customer Service

```bash
cd customer-service
npm start
```

3. Start Booking Service

```bash
cd booking-service
npm start
```

4. Start Payment Service

```bash
cd payment-service
npm start
```

5. Start API Gateway

```bash
cd api-gateway
npm start
```

## API Access Through Gateway

Use these gateway endpoints:

- `GET http://localhost:8080/vehicles`
- `POST http://localhost:8080/vehicles`
- `PUT http://localhost:8080/vehicles/:id/availability`

- `POST http://localhost:8080/customers`
- `GET http://localhost:8080/customers`
- `GET http://localhost:8080/customers/:id`

- `POST http://localhost:8080/bookings`
- `GET http://localhost:8080/bookings`

- `POST http://localhost:8080/payments`
- `GET http://localhost:8080/payments/:id`

## Swagger URLs

Each service exposes Swagger UI at `/api-docs`:

- `http://localhost:8081/api-docs`
- `http://localhost:8082/api-docs`
- `http://localhost:8083/api-docs`
- `http://localhost:8084/api-docs`

## Dashboard

Open `dashboard/index.html` in your browser.

Dashboard features:

- View vehicles
- Create customer
- Create booking
- Simulate payment

All dashboard API calls go through the API Gateway (`http://localhost:8080`).
