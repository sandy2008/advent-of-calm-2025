---
id: identity-provider
title: Identity Provider
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | identity-provider                   |
| **Node Type**       | system             |
| **Name**            | Identity Provider                 |
| **Description**     | Enterprise IdP for OAuth2 authentication.          |

</div>

## Interfaces
    _No interfaces defined._


## Related Nodes
```mermaid
graph TD;
identity-provider[identity-provider]:::highlight;
notification-api -- Connects --> identity-provider;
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
                  shared-service
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Repository</b>
              </td>
              <td>
                  https://github.com/acme/identity-provider
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
