# MobileAgreementsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**acceptMobileAgreement**](MobileAgreementsApi.md#acceptmobileagreement) | **POST** /v1/mobile/agreements/{agreementId}/accept | Accept the given version of an agreement (mobile only) |
| [**declineMobileAgreement**](MobileAgreementsApi.md#declinemobileagreement) | **POST** /v1/mobile/agreements/{agreementId}/decline | Decline an optional agreement (mobile only) |
| [**listMyMobileAgreements**](MobileAgreementsApi.md#listmymobileagreements) | **GET** /v1/mobile/agreements | Active agreements of the caller\&#39;s monitoring centre, with the caller\&#39;s answers (mobile only) |
| [**listMyPendingMobileAgreements**](MobileAgreementsApi.md#listmypendingmobileagreements) | **GET** /v1/mobile/agreements/pending | Agreements not yet answered for their current version (mobile only) |



## acceptMobileAgreement

> MobileAgreementItem acceptMobileAgreement(agreementId, mobileAgreementAnswerRequest, xCorrelationId, idempotencyKey)

Accept the given version of an agreement (mobile only)

### Example

```ts
import {
  Configuration,
  MobileAgreementsApi,
} from '';
import type { AcceptMobileAgreementRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new MobileAgreementsApi(config);

  const body = {
    // string
    agreementId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // MobileAgreementAnswerRequest
    mobileAgreementAnswerRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies AcceptMobileAgreementRequest;

  try {
    const data = await api.acceptMobileAgreement(body);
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
| **agreementId** | `string` |  | [Defaults to `undefined`] |
| **mobileAgreementAnswerRequest** | [MobileAgreementAnswerRequest](MobileAgreementAnswerRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**MobileAgreementItem**](MobileAgreementItem.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## declineMobileAgreement

> MobileAgreementItem declineMobileAgreement(agreementId, mobileAgreementAnswerRequest, xCorrelationId, idempotencyKey)

Decline an optional agreement (mobile only)

A mandatory agreement cannot be declined (422).

### Example

```ts
import {
  Configuration,
  MobileAgreementsApi,
} from '';
import type { DeclineMobileAgreementRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new MobileAgreementsApi(config);

  const body = {
    // string
    agreementId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // MobileAgreementAnswerRequest
    mobileAgreementAnswerRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies DeclineMobileAgreementRequest;

  try {
    const data = await api.declineMobileAgreement(body);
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
| **agreementId** | `string` |  | [Defaults to `undefined`] |
| **mobileAgreementAnswerRequest** | [MobileAgreementAnswerRequest](MobileAgreementAnswerRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**MobileAgreementItem**](MobileAgreementItem.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listMyMobileAgreements

> Array&lt;MobileAgreementItem&gt; listMyMobileAgreements(xCorrelationId)

Active agreements of the caller\&#39;s monitoring centre, with the caller\&#39;s answers (mobile only)

### Example

```ts
import {
  Configuration,
  MobileAgreementsApi,
} from '';
import type { ListMyMobileAgreementsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new MobileAgreementsApi(config);

  const body = {
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies ListMyMobileAgreementsRequest;

  try {
    const data = await api.listMyMobileAgreements(body);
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
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;MobileAgreementItem&gt;**](MobileAgreementItem.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listMyPendingMobileAgreements

> Array&lt;MobileAgreementItem&gt; listMyPendingMobileAgreements(mandatoryOnly, xCorrelationId)

Agreements not yet answered for their current version (mobile only)

Call after sign-in (all) and when resuming a saved session (&#x60;mandatoryOnly&#x3D;true&#x60;).

### Example

```ts
import {
  Configuration,
  MobileAgreementsApi,
} from '';
import type { ListMyPendingMobileAgreementsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new MobileAgreementsApi(config);

  const body = {
    // boolean (optional)
    mandatoryOnly: true,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies ListMyPendingMobileAgreementsRequest;

  try {
    const data = await api.listMyPendingMobileAgreements(body);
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
| **mandatoryOnly** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;MobileAgreementItem&gt;**](MobileAgreementItem.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

