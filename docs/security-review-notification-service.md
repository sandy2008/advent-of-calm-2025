# Security Review: Notification Service

## Review Details
- **Architecture:** architectures/notification-service.json
- **Reviewer:** Security SME
- **Date:** 2025-12-26
- **Review Type:** Pre-implementation security assessment

## Summary
The architecture addresses core security concerns for PII-heavy notifications. Authentication, encryption in transit, and data classification are modeled across relationships. Additional controls were added to cover API authentication, encryption at rest, and PII handling.

## Findings
### High
- None.

### Medium
- Third-party delivery providers (email, SMS, push) require documented data-sharing agreements and monitoring of outbound data usage.

### Low
- Ensure that operational dashboards include security audit logs for notification access and delivery failures.

## Controls Added
- **API Authentication** applied on the Notification API node using OAuth2/JWT.
- **Encryption at Rest** applied on the Message Store node with AES-256-GCM and KMS key rotation.
- **PII Handling** applied at the architecture level with 30-day retention and deletion on request.

## PII Handling Review
- Email addresses and phone numbers are treated as confidential.
- All notification flows are classified as confidential and encrypted in transit.
- Retention limited to 30 days with deletion-on-request capability.

## Third-Party Risk Review
- Email/SMS/Push providers receive PII for delivery.
- Data shared should be restricted to destination and message content.
- Contracts must include breach notification and data handling obligations.

## Decision
**APPROVED**

Conditions:
- Track completion of third-party data-sharing agreements.
- Add security event logging to operations dashboards before launch.
