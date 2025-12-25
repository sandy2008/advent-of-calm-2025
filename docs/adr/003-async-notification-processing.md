# 3. Use Asynchronous Notification Processing

Date: 2024-12-22

## Status
Accepted

## Context
The notification service must handle high volume bursts while providing reliable delivery and retry behavior. The product manager also wants message history retained for 30 days and future push notifications, which increases processing complexity.

## Decision
Use asynchronous processing with a queue between the Notification API and the Message Processor.

**Technical Details:**
- API enqueues notification requests to the message queue.
- Processor workers consume jobs, perform delivery, and record status.
- Queue depth drives auto-scaling of processors.

## Consequences

### Positive
- **Scalability:** Smooths traffic spikes and supports bursty workloads.
- **Resilience:** Failed deliveries can be retried without blocking the API.
- **Extensibility:** New delivery channels can be added without impacting the API.

### Negative
- **Complexity:** Requires queue management and worker orchestration.
- **Latency:** End-to-end delivery adds asynchronous delay.

### Mitigations
- Provide status endpoints for request tracking.
- Monitor queue depth and worker lag to avoid backlogs.
- Implement alerting on failed delivery retries.
