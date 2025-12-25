---
id: notification-api
title: Notification API
---

## Details
<div className="table-container">
| Field               | Value                    |
|---------------------|--------------------------|
| **Unique ID**       | notification-api                   |
| **Node Type**       | service             |
| **Name**            | Notification API                 |
| **Description**     | Public API for submitting notification requests.          |

</div>

## Interfaces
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
                        <b>UniqueId</b>
                    </td>
                    <td>
                        notification-api-rest
                            </td>
                </tr>
                <tr>
                    <td>
                        <b>AdditionalProperties</b>
                    </td>
                    <td>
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
                                        <b>Protocol</b>
                                    </td>
                                    <td>
                                        HTTPS
                                            </td>
                                </tr>
                                <tr>
                                    <td>
                                        <b>Host</b>
                                    </td>
                                    <td>
                                        notify-api.acme.com
                                            </td>
                                </tr>
                                <tr>
                                    <td>
                                        <b>Port</b>
                                    </td>
                                    <td>
                                        443
                                            </td>
                                </tr>
                                <tr>
                                    <td>
                                        <b>Path</b>
                                    </td>
                                    <td>
                                        /v1/notifications
                                            </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>


## Related Nodes
```mermaid
graph TD;
notification-api[notification-api]:::highlight;
notification-api -- Connects --> message-queue;
external-system -- Connects --> notification-api;
notification-api -- Connects --> identity-provider;
classDef highlight fill:#f2bbae;

```
## Controls

        ### Authentication

        API authentication requirements for inbound notification requests.

        <div className="table-container">
            <table>
                <thead>
                <tr>
                    <th>Requirement URL</th>
                    <th>Config</th>
                </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                                <a href="https://acme.com/security/api-authentication" target="_blank">
                                    https://acme.com/security/api-authentication
                                </a>
                        </td>

                        <td>
                                <table>
                                    <thead>
                                    <tr>
                                        <th>Key</th>
                                        <th>Value</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>mechanism</td>
                                            <td>OAuth2</td>
                                        </tr>
                                        <tr>
                                            <td>token-validation</td>
                                            <td>JWT</td>
                                        </tr>
                                        <tr>
                                            <td>issuer</td>
                                            <td>https://idp.acme.com</td>
                                        </tr>
                                        <tr>
                                            <td>required-scopes</td>
                                            <td>notifications:write</td>
                                        </tr>
                                    </tbody>
                                </table>

                        </td>
                    </tr>
                </tbody>
            </table>
        </div>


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
                  horizontal auto-scaling
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Healthcheck</b>
              </td>
              <td>
                  https://notify-api.acme.com/healthz
                      </td>
          </tr>
          <tr>
              <td>
                  <b>Repository</b>
              </td>
              <td>
                  https://github.com/acme/notification-api
                      </td>
          </tr>
          </tbody>
      </table>
  </div>
