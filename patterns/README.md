# CALM Patterns

## What Are Patterns?
Patterns define reusable architecture templates that provide two core capabilities:

1. **Generation**: create architecture scaffolds quickly
2. **Validation**: enforce that architectures conform to required structure

## Using web-app-pattern.json

### Generation

```
calm generate -p patterns/web-app-pattern.json -o my-app.json
```

### Validation

```
calm validate -p patterns/web-app-pattern.json -a my-app.json
```

## What This Pattern Enforces

- Exactly 3 nodes:
  - `web-frontend` (webclient)
  - `api-service` (service)
  - `app-database` (database)
- Exactly 2 relationships:
  - `frontend-to-api` (connects web-frontend -> api-service)
  - `api-to-database` (connects api-service -> app-database)

## What Is Flexible

- Node descriptions
- Interfaces and connection details
- Metadata and operational fields
- Additional documentation fields

## Using company-base-pattern.json

This pattern enforces organizational Standards on all nodes and relationships without constraining structure.

### Validation

```
calm validate -p patterns/company-base-pattern.json -a my-app.json -u url-mapping.json
```

## Structural vs. Standards Patterns

- `web-app-pattern.json` enforces structure (which nodes and relationships must exist).
- `company-base-pattern.json` enforces properties (which required fields must exist on any nodes and relationships).

## Multi-Pattern Validation

Validate an architecture against both patterns to achieve complete compliance:

```
calm validate -p patterns/web-app-pattern.json -a architectures/generated-webapp.json
calm validate -p patterns/company-base-pattern.json -a architectures/generated-webapp.json -u url-mapping.json
```

This keeps patterns focused and reusable. Structural patterns define required components, while standards patterns enforce organization-wide properties. Together, they enable lightweight CI/CD governance without creating a custom combined pattern for every architecture type.

## Pattern Inventory

- `web-app-pattern.json` (structural)
- `company-base-pattern.json` (standards)
- `notification-service-pattern.json` (structural)
- `acme-base-pattern.json` (standards)
