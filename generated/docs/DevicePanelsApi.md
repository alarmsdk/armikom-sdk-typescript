# DevicePanelsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getDevicePanels**](DevicePanelsApi.md#getdevicepanels) | **GET** /v1/device-panels | Armikom Panels of the centre |



## getDevicePanels

> DevicePanelListItemPagedResult getDevicePanels(q, online, troubled, assigned, dealerId, limit, cursor, xCorrelationId)

Armikom Panels of the centre

Ordered by serial number. &#x60;q&#x60;: start of the serial number, a subscriber number, or part of the subscriber\&#39;s name. &#x60;assigned&#x3D;false&#x60; lists panels that connect but belong to no subscriber; only an operator who sees every centre gets those, because such a panel has no centre to check against. 503 PANEL_DEVICE.STORAGE_UNAVAILABLE when the panel tables are not on this installation.

### Example

```ts
import {
  Configuration,
  DevicePanelsApi,
} from '';
import type { GetDevicePanelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DevicePanelsApi(config);

  const body = {
    // string (optional)
    q: q_example,
    // boolean (optional)
    online: true,
    // boolean (optional)
    troubled: true,
    // boolean (optional)
    assigned: true,
    // string (optional)
    dealerId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    limit: 56,
    // string (optional)
    cursor: cursor_example,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetDevicePanelsRequest;

  try {
    const data = await api.getDevicePanels(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **q** | `string` |  | [Optional] [Defaults to `undefined`] |
| **online** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **troubled** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **assigned** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **dealerId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `undefined`] |
| **cursor** | `string` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**DevicePanelListItemPagedResult**](DevicePanelListItemPagedResult.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

