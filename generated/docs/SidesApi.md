# SidesApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**exportSideStatusHistory**](SidesApi.md#exportsidestatushistory) | **POST** /v1/sides/status-history/export | Export the active/passive history of subscribers to CSV or XLSX |
| [**exportSides**](SidesApi.md#exportsides) | **POST** /v1/sides/export | Export subscribers to CSV or XLSX |
| [**getAvailableSideNos**](SidesApi.md#getavailablesidenos) | **GET** /v1/sides/available-side-nos | List all available subscriber numbers in a range (max 2000) |
| [**getNextSideNo**](SidesApi.md#getnextsideno) | **GET** /v1/sides/next-side-no | Get the next available subscriber number for a monitoring center |



## exportSideStatusHistory

> exportSideStatusHistory(sideStatusReportRequest, xCorrelationId, idempotencyKey)

Export the active/passive history of subscribers to CSV or XLSX

Every activation and deactivation in the range, across the subscribers the caller can see: date, subscriber, dealer, direction, reason, comment and the operator who made the change. &#x60;from&#x60;/&#x60;to&#x60; are inclusive and optional. Maximum 50,000 rows.

### Example

```ts
import {
  Configuration,
  SidesApi,
} from '';
import type { ExportSideStatusHistoryRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SidesApi(config);

  const body = {
    // SideStatusReportRequest
    sideStatusReportRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ExportSideStatusHistoryRequest;

  try {
    const data = await api.exportSideStatusHistory(body);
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
| **sideStatusReportRequest** | [SideStatusReportRequest](SideStatusReportRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## exportSides

> exportSides(sideExportRequest, xCorrelationId, idempotencyKey)

Export subscribers to CSV or XLSX

Exports subscribers matching the given filters to a file. Returns the file directly as a download. Maximum 50,000 rows.

### Example

```ts
import {
  Configuration,
  SidesApi,
} from '';
import type { ExportSidesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SidesApi(config);

  const body = {
    // SideExportRequest
    sideExportRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ExportSidesRequest;

  try {
    const data = await api.exportSides(body);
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
| **sideExportRequest** | [SideExportRequest](SideExportRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getAvailableSideNos

> AvailableSideNosResponse getAvailableSideNos(start, end, monitoringCenterId, excludeSideId, xCorrelationId)

List all available subscriber numbers in a range (max 2000)

Returns all available numbers in [start, end] by subtracting Side.SideNo (MC-filtered) and DealerSideNo.SideNo (global). Maximum range size is 2000. Reservations lists the dealer-reserved numbers in the range and the dealer that holds each.

### Example

```ts
import {
  Configuration,
  SidesApi,
} from '';
import type { GetAvailableSideNosRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SidesApi(config);

  const body = {
    // number
    start: 56,
    // number
    end: 56,
    // string (optional)
    monitoringCenterId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string (optional)
    excludeSideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetAvailableSideNosRequest;

  try {
    const data = await api.getAvailableSideNos(body);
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
| **start** | `number` |  | [Defaults to `undefined`] |
| **end** | `number` |  | [Defaults to `undefined`] |
| **monitoringCenterId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **excludeSideId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**AvailableSideNosResponse**](AvailableSideNosResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getNextSideNo

> NextSideNoResponse getNextSideNo(monitoringCenterId, start, end, excludeSideId, xCorrelationId)

Get the next available subscriber number for a monitoring center

Computes the first available SideNo in the monitoring center\&#39;s range by subtracting all used Side.SideNo and all reserved DealerSideNo.SideNo values. Range defaults to MC\&#39;s SideNoStart/SideNoEnd if not specified. D111: a dealer token always uses its own centre (&#x60;monitoringCenterId&#x60; must be its own or absent), counts every dealer\&#39;s subscribers as used, and without &#x60;start&#x60;/&#x60;end&#x60; gets the lowest free number of its own reserved pool first (&#x60;source: dealer-pool&#x60;), else the centre\&#39;s next free one (&#x60;source: range&#x60;).

### Example

```ts
import {
  Configuration,
  SidesApi,
} from '';
import type { GetNextSideNoRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SidesApi(config);

  const body = {
    // string (optional)
    monitoringCenterId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    start: 56,
    // number (optional)
    end: 56,
    // string (optional)
    excludeSideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetNextSideNoRequest;

  try {
    const data = await api.getNextSideNo(body);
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
| **monitoringCenterId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **start** | `number` |  | [Optional] [Defaults to `undefined`] |
| **end** | `number` |  | [Optional] [Defaults to `undefined`] |
| **excludeSideId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**NextSideNoResponse**](NextSideNoResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

