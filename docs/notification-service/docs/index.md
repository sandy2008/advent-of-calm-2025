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
        Container(notification-api, "Notification API", "", "Public API for submitting notification requests.")
        Container(message-queue, "Message Queue", "", "Asynchronous queue for buffering notification jobs.")
        Container(message-processor, "Message Processor", "", "Worker service that processes queued notifications and dispatches delivery.")
        Container(email-delivery, "Email Delivery", "", "Email delivery provider for outbound messages.")
        Container(sms-delivery, "SMS Delivery", "", "SMS provider for outbound text notifications.")
        Container(message-store, "Message Store", "", "Persistent store for message history and delivery status.")
        Container(external-system, "External System", "", "Upstream system that triggers notification requests.")
        Container(identity-provider, "Identity Provider", "", "Enterprise IdP for OAuth2 authentication.")
        Container(push-delivery, "Push Delivery", "", "Planned push notification provider for Phase 2.")
    }

    Rel(notification-api,message-queue,"Connects To")
    Rel(message-queue,message-processor,"Connects To")
    Rel(message-processor,email-delivery,"Connects To")
    Rel(message-processor,sms-delivery,"Connects To")
    Rel(message-processor,message-store,"Connects To")
    Rel(external-system,notification-api,"Connects To")
    Rel(notification-api,identity-provider,"Connects To")
    Rel(message-processor,push-delivery,"Connects To")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="2")
```
## Nodes
    - [Notification API](nodes/notification-api)
    - [Message Queue](nodes/message-queue)
    - [Message Processor](nodes/message-processor)
    - [Email Delivery](nodes/email-delivery)
    - [SMS Delivery](nodes/sms-delivery)
    - [Message Store](nodes/message-store)
    - [External System](nodes/external-system)
    - [Identity Provider](nodes/identity-provider)
    - [Push Delivery](nodes/push-delivery)

## Relationships
    - [Api To Queue](relationships/api-to-queue)
    - [Queue To Processor](relationships/queue-to-processor)
    - [Processor To Email](relationships/processor-to-email)
    - [Processor To Sms](relationships/processor-to-sms)
    - [Processor To Store](relationships/processor-to-store)
    - [External To Api](relationships/external-to-api)
    - [Api To Idp](relationships/api-to-idp)
    - [Processor To Push](relationships/processor-to-push)


## Flows
    - [User Registration Welcome Email](flows/welcome-email-flow)

## Controls
| Requirement URL               | Category    | Scope        | Applied To                |
|-------------------------------|-----------|--------------|---------------------------|
|https://acme.com/security/api-authentication|authentication|Node|notification-api|
|https://acme.com/security/encryption-at-rest|encryption-at-rest|Node|message-store|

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
                  notifications-team
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Runbook</b>
              </td>
              <td>
                  https://runbooks.acme.com/notifications
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Monitoring Dashboard</b>
              </td>
              <td>
                  https://monitoring.acme.com/d/notifications
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Oncall Rotation</b>
              </td>
              <td>
                  https://pagerduty.acme.com/notifications
                      </td>
          </tr>
          </tbody>
      </table>
  </div>

## Adrs
- [docs/adr/003-async-notification-processing.md](docs/adr/003-async-notification-processing.md)
