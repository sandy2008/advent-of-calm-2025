# Service Runbooks

Generated from architecture: 
Generated on: 

---

## Load Balancer

**Unique ID:** `load-balancer`
**Type:** service

### Ownership

| Field | Value |
|------|-------|
| Owner | platform-team |
| On-Call Slack | #oncall-platform |
| Tier | tier-1 |
| Runbook | https://runbooks.example.com/load-balancer |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/load-balancer
- **Log Query:** `service:load-balancer`

### Dependencies

This service depends on:
- api-gateway-1
- api-gateway-2

### Known Failure Modes

No failure modes documented yet.

---

## API Gateway 1

**Unique ID:** `api-gateway-1`
**Type:** service

### Ownership

| Field | Value |
|------|-------|
| Owner | platform-team |
| On-Call Slack | #oncall-platform |
| Tier | tier-1 |
| Runbook | https://runbooks.example.com/api-gateway |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/api-gateway
- **Log Query:** `service:api-gateway-1`

### Dependencies

This service depends on:
- order-service
- inventory-service

### Known Failure Modes

No failure modes documented yet.

---

## API Gateway 2

**Unique ID:** `api-gateway-2`
**Type:** service

### Ownership

| Field | Value |
|------|-------|
| Owner | platform-team |
| On-Call Slack | #oncall-platform |
| Tier | tier-1 |
| Runbook | https://runbooks.example.com/api-gateway |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/api-gateway
- **Log Query:** `service:api-gateway-2`

### Dependencies

This service depends on:
- order-service
- inventory-service

### Known Failure Modes

No failure modes documented yet.

---

## Order Service

**Unique ID:** `order-service`
**Type:** service

### Ownership

| Field | Value |
|------|-------|
| Owner | orders-team |
| On-Call Slack | #oncall-orders |
| Tier | tier-1 |
| Runbook | https://runbooks.example.com/order-service |

### Health & Monitoring

- **Health Endpoint:** `/actuator/health`
- **Dashboard:** https://grafana.example.com/d/order-service
- **Log Query:** `service:order-service`

### Dependencies

This service depends on:
- message-broker
- order-database-primary
- order-database-replica

### Known Failure Modes

#### HTTP 503 errors

| Aspect | Details |
|-------|---------|
| **Likely Cause** | Database connection pool exhausted |
| **How to Check** | Check connection pool metrics in Grafana dashboard |
| **Remediation** | Scale up service replicas or increase pool size |
| **Escalation** | If persists &gt; 5min, page DBA team |

#### High latency (&gt;2s p99)

| Aspect | Details |
|-------|---------|
| **Likely Cause** | Payment service degradation |
| **How to Check** | Check payment-service health and circuit breaker status |
| **Remediation** | Circuit breaker should open automatically; check fallback queue |
| **Escalation** | Contact payments-team if circuit breaker not triggering |

#### Order validation failures

| Aspect | Details |
|-------|---------|
| **Likely Cause** | Inventory service returning stale data |
| **How to Check** | Verify inventory-service cache TTL and database replication lag |
| **Remediation** | Clear inventory cache; check replica sync status |
| **Escalation** | Contact platform-team for cache issues |


---

## Inventory Service

**Unique ID:** `inventory-service`
**Type:** service

### Ownership

| Field | Value |
|------|-------|
| Owner | inventory-team |
| On-Call Slack | #oncall-inventory |
| Tier | tier-2 |
| Runbook | https://runbooks.example.com/inventory-service |

### Health & Monitoring

- **Health Endpoint:** `/actuator/health`
- **Dashboard:** https://grafana.example.com/d/inventory-service
- **Log Query:** `service:inventory-service`

### Dependencies

This service depends on:
- inventory-db

### Known Failure Modes

#### Inventory reads returning stale data

| Aspect | Details |
|-------|---------|
| **Likely Cause** | Cache TTL too long or replica lag |
| **How to Check** | Check cache hit ratio and replication lag metrics |
| **Remediation** | Invalidate cache and verify replica health |
| **Escalation** | Contact inventory-team if lag persists |

#### High error rate on stock updates

| Aspect | Details |
|-------|---------|
| **Likely Cause** | Database write contention |
| **How to Check** | Review database lock metrics and slow query log |
| **Remediation** | Throttle updates and scale write capacity |
| **Escalation** | Page DBA team if lock contention continues |


---

## Payment Service

**Unique ID:** `payment-service`
**Type:** service

### Ownership

| Field | Value |
|------|-------|
| Owner | payments-team |
| On-Call Slack | #oncall-payments |
| Tier | tier-1 |
| Runbook | https://runbooks.example.com/payment-service |

### Health & Monitoring

- **Health Endpoint:** `/actuator/health`
- **Dashboard:** https://grafana.example.com/d/payment-service
- **Log Query:** `service:payment-service`

### Dependencies

This service depends on:
- message-broker

### Known Failure Modes

#### Queue backlog growing rapidly

| Aspect | Details |
|-------|---------|
| **Likely Cause** | Payment workers down or throttled |
| **How to Check** | Check worker autoscaling and broker queue depth |
| **Remediation** | Scale payment workers and clear failed messages |
| **Escalation** | Page payments-team if backlog persists &gt; 10min |

#### Timeouts calling payment provider

| Aspect | Details |
|-------|---------|
| **Likely Cause** | External provider latency or outage |
| **How to Check** | Check provider status page and outbound latency metrics |
| **Remediation** | Enable retry with backoff; switch to secondary provider |
| **Escalation** | Notify vendor support and incident commander |


---


## Quick Links

| Service | Health Check | Dashboard | Runbook |
|---------|--------------|-----------|---------|
| Load Balancer | `/health` | [Dashboard](https://grafana.example.com/d/load-balancer) | [Runbook](https://runbooks.example.com/load-balancer) |
| API Gateway 1 | `/health` | [Dashboard](https://grafana.example.com/d/api-gateway) | [Runbook](https://runbooks.example.com/api-gateway) |
| API Gateway 2 | `/health` | [Dashboard](https://grafana.example.com/d/api-gateway) | [Runbook](https://runbooks.example.com/api-gateway) |
| Order Service | `/actuator/health` | [Dashboard](https://grafana.example.com/d/order-service) | [Runbook](https://runbooks.example.com/order-service) |
| Inventory Service | `/actuator/health` | [Dashboard](https://grafana.example.com/d/inventory-service) | [Runbook](https://runbooks.example.com/inventory-service) |
| Payment Service | `/actuator/health` | [Dashboard](https://grafana.example.com/d/payment-service) | [Runbook](https://runbooks.example.com/payment-service) |
