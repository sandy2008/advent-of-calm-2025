# On-Call Quick Reference

**Architecture:** 
**Generated:** 

## Service Contacts

| Service | Owner | On-Call Channel | Tier |
|---------|-------|-----------------|------|
| Load Balancer | platform-team | #oncall-platform | tier-1 |
| API Gateway 1 | platform-team | #oncall-platform | tier-1 |
| API Gateway 2 | platform-team | #oncall-platform | tier-1 |
| Order Service | orders-team | #oncall-orders | tier-1 |
| Inventory Service | inventory-team | #oncall-inventory | tier-2 |
| Payment Service | payments-team | #oncall-payments | tier-1 |

## Monitoring Links

| Tool | Link |
|------|------|
| Grafana | https://grafana.example.com/d/ecommerce-overview |
| Kibana | https://kibana.example.com/app/discover#/ecommerce-* |
| PagerDuty | https://pagerduty.example.com/services/ECOMMERCE |
| Status Page | https://status.example.com |

## Escalation Matrix

| Tier | Response Time | Escalation Path |
|-----|---------------|-----------------|
| tier-1 | 15 minutes | Page immediately, all-hands |
| tier-2 | 30 minutes | Page on-call, notify manager |
| tier-3 | 2 hours | Slack notification, next business day OK |
