---
id: external-system
title: External System
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | external-system                   |
| **Node Type**       | system             |
| **Name**            | External System                 |
| **Description**     | Upstream system that triggers notification requests.          |

</div>

## Interfaces
    _No interfaces defined._


## Related Nodes
```mermaid
graph TD;
external-system[external-system]:::highlight;
external-system -- Connects --> notification-api;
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
                  external
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Repository</b>
              </td>
              <td>
                  https://github.com/acme/external-system
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
