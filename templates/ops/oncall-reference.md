# On-Call Quick Reference

**Architecture:** {{metadata.name}}
**Generated:** {{now}}

## Service Contacts

| Service | Owner | On-Call Channel | Tier |
|---------|-------|-----------------|------|
{{#each nodes}}
{{#if (eq node-type "service")}}
| {{name}} | {{metadata.owner}} | {{metadata.oncall-slack}} | {{metadata.tier}} |
{{/if}}
{{/each}}

## Monitoring Links

| Tool | Link |
|------|------|
{{#if metadata.monitoring}}
| Grafana | {{metadata.monitoring.grafana-dashboard}} |
| Kibana | {{metadata.monitoring.kibana-logs}} |
| PagerDuty | {{metadata.monitoring.pagerduty-service}} |
| Status Page | {{metadata.monitoring.statuspage}} |
{{/if}}

## Escalation Matrix

| Tier | Response Time | Escalation Path |
|-----|---------------|-----------------|
| tier-1 | 15 minutes | Page immediately, all-hands |
| tier-2 | 30 minutes | Page on-call, notify manager |
| tier-3 | 2 hours | Slack notification, next business day OK |
