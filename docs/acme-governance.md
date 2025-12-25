# Acme Corp Governance Framework

## Overview
This document defines the governance artifacts for Acme Corp notification services. Teams must validate their architectures against both the structural pattern and the standards pattern to ensure compliance.

## Standards
### Node Standard (Acme)
File: `standards/acme-node-standard.json`

Required properties on every node:
- `costCenter` (FinOps tracking)
- `owner` (incident ownership)
- `environment` (development/staging/production)
- `dataSensitivity` (public/internal/confidential/restricted)
- `contact` (support channel or email)

### Relationship Standard (Acme)
File: `standards/acme-relationship-standard.json`

Required properties on every relationship:
- `dataClassification`
- `encrypted`
- `sla` (availability percentage)
- `interactionType` (synchronous/asynchronous)

## Patterns
### Notification Service Structural Pattern
File: `patterns/notification-service-pattern.json`

Enforces required components:
- Notification API
- Message queue
- Message processor
- Email delivery channel
- SMS delivery channel
- Message store

### Acme Base Standards Pattern
File: `patterns/acme-base-pattern.json`

Enforces Acme standards on any architecture without constraining structure.

## Validation Workflow
Run both validations to prove compliance:

```
# Structural validation
calm validate -p patterns/notification-service-pattern.json -a architectures/notification-service.json

# Standards validation
calm validate -p patterns/acme-base-pattern.json -a architectures/notification-service.json -u url-mapping.json
```

## Multi-Pattern Validation Approach
Acme uses two focused patterns rather than one combined pattern:
- Structural patterns enforce required components for an architecture type.
- Standards patterns enforce organization-wide required properties.

This keeps patterns simple, reusable, and easy to update when standards evolve.
