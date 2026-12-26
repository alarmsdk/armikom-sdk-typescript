# OperatorActivityApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**exportOperatorActivity**](OperatorActivityApi.md#exportoperatoractivity) | **GET** /v1/operator-activity/export | Sessions, and one operator\&#39;s activity, as an Excel file |
| [**listOperatorActivityEvents**](OperatorActivityApi.md#listoperatoractivityevents) | **GET** /v1/operator-activity/events | What one operator did, in order |
| [**listOperatorSessions**](OperatorActivityApi.md#listoperatorsessions) | **GET** /v1/operator-activity/sessions | Operators\&#39; working sessions: sign-in, sign-out and what was done |



## exportOperatorActivity

> exportOperatorActivity(from, to, operatorId, monitoringCenterId, timeZone, xCorrelationId)

Sessions, and one operator\&#39;s activity, as an Excel file

One sheet of sessions; with operatorId a second sheet with that operator\&#39;s activity, at most 20,000 rows. timeZone is an IANA id, UTC when absent. Requires scorecard:read; system:admin alone is not enough.

### Example

```ts
import {
  Configuration,
  OperatorActivityApi,
} from '';
import type { ExportOperatorActivityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OperatorActivityApi(config);

  const body = {
    // Date
    from: 2013-10-20T19:20:30+01:00,
    // Date
    to: 2013-10-20T19:20:30+01:00,
    // string (optional)
    operatorId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string (optional)
    monitoringCenterId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string (optional)
    timeZone: timeZone_example,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies ExportOperatorActivityRequest;

  try {
    const data = await api.exportOperatorActivity(body);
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
| **from** | `Date` |  | [Defaults to `undefined`] |
| **to** | `Date` |  | [Defaults to `undefined`] |
| **operatorId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **monitoringCenterId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **timeZone** | `string` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listOperatorActivityEvents

> OperatorActivityEventListResponse listOperatorActivityEvents(from, to, operatorId, monitoringCenterId, category, page, pageSize, xCorrelationId)

What one operator did, in order

Oldest first. category narrows to session, alarm, subscriber, message, screen or other. from/to are UTC, at most 31 days. Requires scorecard:read; system:admin alone is not enough.

### Example

```ts
import {
  Configuration,
  OperatorActivityApi,
} from '';
import type { ListOperatorActivityEventsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OperatorActivityApi(config);

  const body = {
    // Date
    from: 2013-10-20T19:20:30+01:00,
    // Date
    to: 2013-10-20T19:20:30+01:00,
    // string
    operatorId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string (optional)
    monitoringCenterId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string (optional)
    category: category_example,
    // number (optional)
    page: 56,
    // number (optional)
    pageSize: 56,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies ListOperatorActivityEventsRequest;

  try {
    const data = await api.listOperatorActivityEvents(body);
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
| **from** | `Date` |  | [Defaults to `undefined`] |
| **to** | `Date` |  | [Defaults to `undefined`] |
| **operatorId** | `string` |  | [Defaults to `undefined`] |
| **monitoringCenterId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **category** | `string` |  | [Optional] [Defaults to `undefined`] |
| **page** | `number` |  | [Optional] [Defaults to `1`] |
| **pageSize** | `number` |  | [Optional] [Defaults to `100`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**OperatorActivityEventListResponse**](OperatorActivityEventListResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listOperatorSessions

> OperatorSessionListResponse listOperatorSessions(from, to, operatorId, monitoringCenterId, page, pageSize, xCorrelationId)

Operators\&#39; working sessions: sign-in, sign-out and what was done

Newest first. Sign-ins less than two hours apart are one session, because unlocking the console is a sign-in too. endKind tells a real sign-out from the last sign of life. from/to are UTC, at most 31 days. Requires scorecard:read; system:admin alone is not enough.

### Example

```ts
import {
  Configuration,
  OperatorActivityApi,
} from '';
import type { ListOperatorSessionsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OperatorActivityApi(config);

  const body = {
    // Date
    from: 2013-10-20T19:20:30+01:00,
    // Date
    to: 2013-10-20T19:20:30+01:00,
    // string (optional)
    operatorId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string (optional)
    monitoringCenterId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    page: 56,
    // number (optional)
    pageSize: 56,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies ListOperatorSessionsRequest;

  try {
    const data = await api.listOperatorSessions(body);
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
| **from** | `Date` |  | [Defaults to `undefined`] |
| **to** | `Date` |  | [Defaults to `undefined`] |
| **operatorId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **monitoringCenterId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **page** | `number` |  | [Optional] [Defaults to `1`] |
| **pageSize** | `number` |  | [Optional] [Defaults to `50`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**OperatorSessionListResponse**](OperatorSessionListResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

