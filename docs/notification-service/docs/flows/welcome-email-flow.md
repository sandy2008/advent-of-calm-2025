---
id: welcome-email-flow
title: User Registration Welcome Email
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | welcome-email-flow                   |
| **Name**            | User Registration Welcome Email                 |
| **Description**     | Flow for sending a welcome email after user registration.          |
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
            External System ->> Notification API: External system submits a welcome email request.
            Notification API ->> Identity Provider: API validates the request with the IdP.
            Notification API ->> Message Queue: Request is queued for asynchronous processing.
            Message Queue ->> Message Processor: Processor receives the queued notification job.
            Message Processor ->> Email Delivery: Email provider delivers the welcome email.
            Message Processor ->> Message Store: Delivery status is recorded in the message store.
```
## Controls
    _No controls defined._

## Metadata
  _No Metadata defined._
