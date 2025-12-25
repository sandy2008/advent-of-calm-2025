---
architecture: ../architectures/ecommerce-platform.json
---
# Node Inventory: E-commerce order processing platform

| Name | Type | ID | Description |
|------|------|-------|-------------|
| E-Commerce Platform | System | `ecommerce-platform` | Order processing platform composed of customer-facing services and data stores. |
| Customer | Actor | `customer` | End user placing orders via the storefront. |
| Admin | Actor | `admin` | Operations user managing inventory and order issues. |
| API Gateway | Service | `api-gateway` | Public entry point for customer and admin requests. |
| Order Service | Service | `order-service` | Creates and tracks customer orders. |
| Inventory Service | Service | `inventory-service` | Manages stock availability and reservations. |
| Payment Service | Service | `payment-service` | Processes customer payments and captures funds. |
| Order Database | Database | `order-db` | Stores order records, statuses, and history. |
| Inventory Database | Database | `inventory-db` | Stores product stock and reservation data. |

## Services Only

- **API Gateway** (`api-gateway`): Public entry point for customer and admin requests.
- **Order Service** (`order-service`): Creates and tracks customer orders.
- **Inventory Service** (`inventory-service`): Manages stock availability and reservations.
- **Payment Service** (`payment-service`): Processes customer payments and captures funds.

## Databases Only

- **Order Database** (`order-db`): Stores order records, statuses, and history.
- **Inventory Database** (`inventory-db`): Stores product stock and reservation data.

## Actors

- **Customer**: End user placing orders via the storefront.
- **Admin**: Operations user managing inventory and order issues.
