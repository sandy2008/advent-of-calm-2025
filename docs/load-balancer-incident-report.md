# Load Balancer Incident Report

## Summary
A load balancer health check misconfiguration caused api-gateway-2 to be marked unhealthy, shifting all traffic to api-gateway-1. The remaining gateway became overloaded, leading to checkout failures and reduced order completion.

## Affected Services and Tiers
- Load Balancer (tier-1)
- API Gateway 1 (tier-1)
- Order Service (tier-1)
- Payment Service (tier-1)

## Business Flows Impacted
- Order processing flow: customers unable to complete purchases
- Inventory check flow: admin inventory updates delayed

## Customer Impact
- Checkout failures and significant order completion drop
- Customer messaging displayed: "Order processing delayed"

## Timeline
- T0: Health check config change applied
- T+5m: api-gateway-2 marked unhealthy
- T+8m: api-gateway-1 CPU saturated, latency spikes
- T+12m: Order completion drops ~80%, incident declared
- T+20m: Health check fixed, traffic restored

## Remediation Steps
1. Rolled back health check configuration
2. Re-registered api-gateway-2 in load balancer pool
3. Scaled api-gateway-1 replicas temporarily

## Follow-up Actions
- Add automated health check validation tests
- Alert on gateway traffic imbalance
- Document runbook for LB health check changes
