---
architecture: ../architectures/ecommerce-platform.json
---
# Relationship Details: E-commerce order processing platform

### customer-interacts-api-gateway


**Type:** Interaction

- **Actor:** `customer`
- **Interacts with:** `api-gateway`


---
### admin-interacts-api-gateway


**Type:** Interaction

- **Actor:** `admin`
- **Interacts with:** `api-gateway`


---
### api-gateway-connects-order-service

**Type:** Connection

| Property | Value |
|----------|-------|
| Source | `api-gateway` |
| Destination | `order-service` |
| Source Interfaces | `public-api` |
| Dest Interfaces | `order-api` |



---
### api-gateway-connects-inventory-service

**Type:** Connection

| Property | Value |
|----------|-------|
| Source | `api-gateway` |
| Destination | `inventory-service` |
| Source Interfaces | `public-api` |
| Dest Interfaces | `inventory-api` |



---
### order-service-connects-order-db

**Type:** Connection

| Property | Value |
|----------|-------|
| Source | `order-service` |
| Destination | `order-db` |
| Source Interfaces | `order-api` |
| Dest Interfaces | `order-db-conn` |



---
### order-service-connects-payment-service

**Type:** Connection

| Property | Value |
|----------|-------|
| Source | `order-service` |
| Destination | `payment-service` |
| Source Interfaces | `order-api` |
| Dest Interfaces | `payment-api` |



---
### inventory-service-connects-inventory-db

**Type:** Connection

| Property | Value |
|----------|-------|
| Source | `inventory-service` |
| Destination | `inventory-db` |
| Source Interfaces | `inventory-api` |
| Dest Interfaces | `inventory-db-conn` |



---
### ecommerce-platform-composed-of-core-services



**Type:** Composition

- **Container:** `ecommerce-platform`
- **Contains:** `api-gateway`, `order-service`, `inventory-service`, `payment-service`, `order-db`, `inventory-db`

---
