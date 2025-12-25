---
id: message-processor
title: Message Processor
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | message-processor                   |
| **Node Type**       | service             |
| **Name**            | Message Processor                 |
| **Description**     | Worker service that processes queued notifications and dispatches delivery.          |

</div>

## Interfaces
    _No interfaces defined._


## Related Nodes
```mermaid
graph TD;
message-processor[message-processor]:::highlight;
message-queue -- Connects --> message-processor;
message-processor -- Connects --> email-delivery;
message-processor -- Connects --> sms-delivery;
message-processor -- Connects --> message-store;
message-processor -- Connects --> push-delivery;
classDef highlight fill:#f2bbae;

```
## Controls
    _No controls defined._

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
                  <b>Deployment</b>
              </td>
              <td>
                  containers
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Scaling</b>
              </td>
              <td>
                  queue depth auto-scaling
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Healthcheck</b>
              </td>
              <td>
                  https://notify-processor.acme.com/healthz
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Repository</b>
              </td>
              <td>
                  https://github.com/acme/notification-processor
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
