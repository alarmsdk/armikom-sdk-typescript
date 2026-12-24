# OnboardingApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**onboardingComplete**](OnboardingApi.md#onboardingcompleteoperation) | **POST** /v1/onboarding/complete | Create the account and a pending subscriber, and sign in |
| [**onboardingListBrands**](OnboardingApi.md#onboardinglistbrands) | **GET** /v1/onboarding/brands | Panel brands to choose from |
| [**onboardingListModels**](OnboardingApi.md#onboardinglistmodels) | **GET** /v1/onboarding/brands/{brandId}/models | Panel models of a brand |
| [**onboardingRequestOtp**](OnboardingApi.md#onboardingrequestotp) | **POST** /v1/onboarding/request-otp | Send an SMS verification code to a new customer\&#39;s phone |
| [**onboardingVerifyOtp**](OnboardingApi.md#onboardingverifyotp) | **POST** /v1/onboarding/verify-otp | Verify the SMS code and get a verification token |



## onboardingComplete

> OnboardingCompleteResponse onboardingComplete(onboardingCompleteRequest, xCorrelationId, idempotencyKey)

Create the account and a pending subscriber, and sign in

Final step. Creates the mobile user (with a password nobody knows: the next sign-in needs one set by the monitoring centre) and a subscriber that is not approved, not active and has no centre, then returns tokens like POST /v1/auth/login (type&#x3D;mobile).

### Example

```ts
import {
  Configuration,
  OnboardingApi,
} from '';
import type { OnboardingCompleteOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new OnboardingApi();

  const body = {
    // OnboardingCompleteRequest
    onboardingCompleteRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OnboardingCompleteOperationRequest;

  try {
    const data = await api.onboardingComplete(body);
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
| **onboardingCompleteRequest** | [OnboardingCompleteRequest](OnboardingCompleteRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**OnboardingCompleteResponse**](OnboardingCompleteResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **401** | Unauthorized |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## onboardingListBrands

> Array&lt;OnboardingBrandItem&gt; onboardingListBrands(xCorrelationId)

Panel brands to choose from

### Example

```ts
import {
  Configuration,
  OnboardingApi,
} from '';
import type { OnboardingListBrandsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new OnboardingApi();

  const body = {
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies OnboardingListBrandsRequest;

  try {
    const data = await api.onboardingListBrands(body);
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

[**Array&lt;OnboardingBrandItem&gt;**](OnboardingBrandItem.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## onboardingListModels

> Array&lt;OnboardingModelItem&gt; onboardingListModels(brandId, xCorrelationId)

Panel models of a brand

### Example

```ts
import {
  Configuration,
  OnboardingApi,
} from '';
import type { OnboardingListModelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new OnboardingApi();

  const body = {
    // string
    brandId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies OnboardingListModelsRequest;

  try {
    const data = await api.onboardingListModels(body);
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
| **brandId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;OnboardingModelItem&gt;**](OnboardingModelItem.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## onboardingRequestOtp

> OnboardingOtpResponse onboardingRequestOtp(onboardingOtpRequest, xCorrelationId, idempotencyKey)

Send an SMS verification code to a new customer\&#39;s phone

Step 1. 409 when the phone already has an account, 429 (with Retry-After) when a code went out in the last 60 s or the global SMS budget is spent.

### Example

```ts
import {
  Configuration,
  OnboardingApi,
} from '';
import type { OnboardingRequestOtpRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new OnboardingApi();

  const body = {
    // OnboardingOtpRequest
    onboardingOtpRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OnboardingRequestOtpRequest;

  try {
    const data = await api.onboardingRequestOtp(body);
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
| **onboardingOtpRequest** | [OnboardingOtpRequest](OnboardingOtpRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**OnboardingOtpResponse**](OnboardingOtpResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **429** | Too Many Requests |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **502** | Bad Gateway |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## onboardingVerifyOtp

> OnboardingVerifyResponse onboardingVerifyOtp(onboardingVerifyRequest, xCorrelationId, idempotencyKey)

Verify the SMS code and get a verification token

Step 2. Five wrong codes end the code (429). The token is valid for 30 minutes, once.

### Example

```ts
import {
  Configuration,
  OnboardingApi,
} from '';
import type { OnboardingVerifyOtpRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new OnboardingApi();

  const body = {
    // OnboardingVerifyRequest
    onboardingVerifyRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies OnboardingVerifyOtpRequest;

  try {
    const data = await api.onboardingVerifyOtp(body);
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
| **onboardingVerifyRequest** | [OnboardingVerifyRequest](OnboardingVerifyRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**OnboardingVerifyResponse**](OnboardingVerifyResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **429** | Too Many Requests |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

