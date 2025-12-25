---
id: index
title: Welcome to CALM Documentation
sidebar_position: 1
slug: /
---

# Welcome to CALM Documentation

This documentation is generated from the **CALM Architecture-as-Code** model.

## High Level Architecture
```mermaid
C4Deployment

    Deployment_Node(deployment, "Architecture", ""){
        Deployment_Node(ecommerce-platform, "E-Commerce Platform", "Order processing platform composed of customer-facing services and data stores."){
            Container(api-gateway, "API Gateway", "", "Public entry point for customer and admin requests.")
            Container(order-service, "Order Service", "", "Creates and tracks customer orders.")
            Container(inventory-service, "Inventory Service", "", "Manages stock availability and reservations.")
            Container(payment-service, "Payment Service", "", "Processes customer payments and captures funds.")
            Container(order-db, "Order Database", "", "Stores order records, statuses, and history.")
            Container(inventory-db, "Inventory Database", "", "Stores product stock and reservation data.")
        }
        Person(customer, "Customer", "End user placing orders via the storefront.")
        Person(admin, "Admin", "Operations user managing inventory and order issues.")
    }

    Rel(customer,api-gateway,"Interacts With")
    Rel(admin,api-gateway,"Interacts With")
    Rel(api-gateway,order-service,"Connects To")
    Rel(api-gateway,inventory-service,"Connects To")
    Rel(order-service,order-db,"Connects To")
    Rel(order-service,payment-service,"Connects To")
    Rel(inventory-service,inventory-db,"Connects To")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="2")
```
## Nodes
    - [E-Commerce Platform](nodes/ecommerce-platform)
    - [Customer](nodes/customer)
    - [Admin](nodes/admin)
    - [API Gateway](nodes/api-gateway)
    - [Order Service](nodes/order-service)
    - [Inventory Service](nodes/inventory-service)
    - [Payment Service](nodes/payment-service)
    - [Order Database](nodes/order-db)
    - [Inventory Database](nodes/inventory-db)

## Relationships
    - [Customer Interacts Api Gateway](relationships/customer-interacts-api-gateway)
    - [Admin Interacts Api Gateway](relationships/admin-interacts-api-gateway)
    - [Api Gateway Connects Order Service](relationships/api-gateway-connects-order-service)
    - [Api Gateway Connects Inventory Service](relationships/api-gateway-connects-inventory-service)
    - [Order Service Connects Order Db](relationships/order-service-connects-order-db)
    - [Order Service Connects Payment Service](relationships/order-service-connects-payment-service)
    - [Inventory Service Connects Inventory Db](relationships/inventory-service-connects-inventory-db)
    - [Ecommerce Platform Composed Of Core Services](relationships/ecommerce-platform-composed-of-core-services)


## Flows
    - [Customer Order Processing](flows/order-processing-flow)
    - [Inventory Stock Check](flows/inventory-check-flow)

## Controls
| Requirement URL               | Category    | Scope        | Applied To                |
|-------------------------------|-----------|--------------|---------------------------|
|https://internal-policy.example.com/performance/rate-limiting|performance|Node|api-gateway|
|https://www.pcisecuritystandards.org/documents/PCI-DSS-v4.0|compliance|Node|payment-service|
|https://internal-policy.example.com/audit/transaction-logging|audit|Flow|order-processing-flow|

## Metadata
  <div className="table-container">
      <table>
          <thead>
          <tr>
              <th>Key</th>
              <th>Value</th>
          </tr>
          </thead>
          <tbody>
          <tr>
              <td>
                  <b>Owner</b>
              </td>
              <td>
                  ecommerce-platform@example.com
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Version</b>
              </td>
              <td>
                  1.0.0
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Created</b>
              </td>
              <td>
                  2025-12-26
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Description</b>
              </td>
              <td>
                  E-commerce order processing platform
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Tags</b>
              </td>
              <td>
                  <ul>
                      <li>ecommerce</li>
                      <li>microservices</li>
                      <li>orders</li>
                  </ul>
              </td>
          </tr>
          </tbody>
      </table>
  </div>

## Adrs
- [docs/adr/0001-use-message-queue-for-async-processing.md](docs/adr/0001-use-message-queue-for-async-processing.md)
- [docs/adr/0002-use-oauth2-for-api-authentication.md](docs/adr/0002-use-oauth2-for-api-authentication.md)
