# SubscribersApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**activateSide**](SubscribersApi.md#activatesideoperation) | **POST** /v1/sides/{sideId}/activate | Set a subscriber to active |
| [**applySideDeactivateBatch**](SubscribersApi.md#applysidedeactivatebatch) | **POST** /v1/sides/deactivate-batch | make many subscribers passive |
| [**applySideEndDateBatch**](SubscribersApi.md#applysideenddatebatch) | **POST** /v1/sides/end-date-batch | Bulk change of subscription end dates |
| [**applySideNotifyRuleBatch**](SubscribersApi.md#applysidenotifyrulebatch) | **POST** /v1/sides/notify-rule-batch | Add and remove notification rules on many subscribers |
| [**applySideSmsRuleBatch**](SubscribersApi.md#applysidesmsrulebatch) | **POST** /v1/sides/sms-rule-batch | Add and remove SMS rules on many subscribers |
| [**applySideToleranceBatch**](SubscribersApi.md#applysidetolerancebatch) | **POST** /v1/sides/tolerance-batch | Bulk change of working-hours tolerances |
| [**approveSide**](SubscribersApi.md#approvesideoperation) | **POST** /v1/sides/{sideId}/approve | Approve a subscriber |
| [**batchUpdateSides**](SubscribersApi.md#batchupdatesides) | **POST** /v1/sides/batch-update | Set the same field values on many subscribers at once |
| [**changeSideMonitoringCenter**](SubscribersApi.md#changesidemonitoringcenteroperation) | **POST** /v1/sides/{sideId}/change-monitoring-center | Move a subscriber to another monitoring center |
| [**changeSideNo**](SubscribersApi.md#changesidenooperation) | **POST** /v1/sides/{sideId}/change-side-no | Move a subscriber to a free number |
| [**cloneSide**](SubscribersApi.md#clonesideoperation) | **POST** /v1/sides/{sideId}/clone | Clone a subscriber |
| [**createPartition**](SubscribersApi.md#createpartitionoperation) | **POST** /v1/sides/{sideId}/partitions | Create a partition of a subscriber |
| [**createSide**](SubscribersApi.md#createsideoperation) | **POST** /v1/sides | Create a new subscriber |
| [**deactivateSide**](SubscribersApi.md#deactivatesideoperation) | **POST** /v1/sides/{sideId}/deactivate | Set a subscriber to passive |
| [**deleteSide**](SubscribersApi.md#deleteside) | **DELETE** /v1/sides/{sideId} | Delete (soft) a passive subscriber |
| [**getSideAgreements**](SubscribersApi.md#getsideagreements) | **GET** /v1/sides/{sideId}/agreements | List agreements for a subscriber |
| [**getSideById**](SubscribersApi.md#getsidebyid) | **GET** /v1/sides/{sideId} | Get subscriber detail by ID |
| [**getSideContacts**](SubscribersApi.md#getsidecontacts) | **GET** /v1/sides/{sideId}/contacts | List contacts for a subscriber |
| [**getSideControls**](SubscribersApi.md#getsidecontrols) | **GET** /v1/sides/{sideId}/controls | List control records for a subscriber |
| [**getSideDeletePreview**](SubscribersApi.md#getsidedeletepreview) | **GET** /v1/sides/{sideId}/delete-preview | Preview what deleting a subscriber affects |
| [**getSideDocuments**](SubscribersApi.md#getsidedocuments) | **GET** /v1/sides/{sideId}/documents | List document metadata for a subscriber |
| [**getSideEffectiveHolidays**](SubscribersApi.md#getsideeffectiveholidays) | **GET** /v1/sides/{sideId}/holidays/effective | List every holiday the Engine applies to a subscriber |
| [**getSideHolidays**](SubscribersApi.md#getsideholidays) | **GET** /v1/sides/{sideId}/holidays | List holidays for a subscriber |
| [**getSideMails**](SubscribersApi.md#getsidemails) | **GET** /v1/sides/{sideId}/mails | List e-mail notification rules for a subscriber |
| [**getSideNotes**](SubscribersApi.md#getsidenotes) | **GET** /v1/sides/{sideId}/notes | List notes for a subscriber |
| [**getSideSignalTypes**](SubscribersApi.md#getsidesignaltypes) | **GET** /v1/sides/{sideId}/signal-types | List signal type overrides for a subscriber |
| [**getSideSignals**](SubscribersApi.md#getsidesignals) | **GET** /v1/sides/{id}/signals | Get signal history for a subscriber |
| [**getSideSimCards**](SubscribersApi.md#getsidesimcards) | **GET** /v1/sides/{sideId}/sim-cards | List SIM cards for a subscriber |
| [**getSideSmsConfig**](SubscribersApi.md#getsidesmsconfig) | **GET** /v1/sides/{sideId}/sms-config | List SMS notification rules for a subscriber |
| [**getSideTimetables**](SubscribersApi.md#getsidetimetables) | **GET** /v1/sides/{sideId}/timetables | List timetable entries for a subscriber |
| [**getSideUsers**](SubscribersApi.md#getsideusers) | **GET** /v1/sides/{sideId}/users | List users (key holders) for a subscriber |
| [**getSideZones**](SubscribersApi.md#getsidezones) | **GET** /v1/sides/{sideId}/zones | List zones for a subscriber |
| [**getSides**](SubscribersApi.md#getsides) | **GET** /v1/sides | List subscribers with filtering, sorting and pagination |
| [**getUnapprovedSides**](SubscribersApi.md#getunapprovedsides) | **GET** /v1/sides/unapproved | List unapproved active subscribers |
| [**listDeletedSides**](SubscribersApi.md#listdeletedsides) | **GET** /v1/sides/deleted | List deleted subscribers |
| [**previewSideDeactivateBatch**](SubscribersApi.md#previewsidedeactivatebatch) | **POST** /v1/sides/deactivate-batch/preview | Preview: make many subscribers passive |
| [**previewSideEndDateBatch**](SubscribersApi.md#previewsideenddatebatch) | **POST** /v1/sides/end-date-batch/preview | Preview a bulk change of subscription end dates |
| [**previewSideNotifyRuleBatch**](SubscribersApi.md#previewsidenotifyrulebatch) | **POST** /v1/sides/notify-rule-batch/preview | Preview adding and removing notification rules on many subscribers |
| [**previewSideSmsRuleBatch**](SubscribersApi.md#previewsidesmsrulebatch) | **POST** /v1/sides/sms-rule-batch/preview | Preview adding and removing SMS rules on many subscribers |
| [**previewSideToleranceBatch**](SubscribersApi.md#previewsidetolerancebatch) | **POST** /v1/sides/tolerance-batch/preview | Preview a bulk change of working-hours tolerances |
| [**restoreSide**](SubscribersApi.md#restoreside) | **POST** /v1/sides/{sideId}/restore | Restore a deleted subscriber |
| [**sendSidePanelCommand**](SubscribersApi.md#sendsidepanelcommand) | **POST** /v1/sides/{sideId}/panel-command | Arm, home-arm or disarm the subscriber\&#39;s panel |
| [**updateSide**](SubscribersApi.md#updatesideoperation) | **PUT** /v1/sides/{sideId} | Update an existing subscriber |



## activateSide

> SideStatusResponse activateSide(sideId, xCorrelationId, idempotencyKey, activateSideRequest)

Set a subscriber to active

Activates a subscriber. Clears PassiveDate. An ActiveCategory (reason) is optional. CloudAlarm subscribers are rejected. 409 SIDE.SIDE_NO_DUPLICATE when another active subscriber of the centre now holds its number (the centre reuses passive numbers).

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ActivateSideOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // ActivateSideRequest (optional)
    activateSideRequest: ...,
  } satisfies ActivateSideOperationRequest;

  try {
    const data = await api.activateSide(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |
| **activateSideRequest** | [ActivateSideRequest](ActivateSideRequest.md) |  | [Optional] |

### Return type

[**SideStatusResponse**](SideStatusResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## applySideDeactivateBatch

> SideDeactivateBatchResponse applySideDeactivateBatch(sideDeactivateBatchRequest, xCorrelationId, idempotencyKey)

make many subscribers passive

Each subscriber is deactivated exactly as by the single call, with the same reason and note (both required to apply): history row, live event and status mails. Already passive, unknown and CloudAlarm subscribers come back in &#x60;failures[]&#x60;. At most 500 subscribers per call. &#x60;mail&#x60; counts the mails per audience.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ApplySideDeactivateBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideDeactivateBatchRequest
    sideDeactivateBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ApplySideDeactivateBatchRequest;

  try {
    const data = await api.applySideDeactivateBatch(body);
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
| **sideDeactivateBatchRequest** | [SideDeactivateBatchRequest](SideDeactivateBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideDeactivateBatchResponse**](SideDeactivateBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## applySideEndDateBatch

> SideEndDateBatchResponse applySideEndDateBatch(sideEndDateBatchRequest, xCorrelationId, idempotencyKey)

Bulk change of subscription end dates

Same computation as the preview, saved in one transaction. Only &#x60;EndDate&#x60; changes: no other field, no active/passive change, no notifications. At most 1000 subscribers per call. Recorded in the audit trail as &#x60;sides:end-date-batch&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ApplySideEndDateBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideEndDateBatchRequest
    sideEndDateBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ApplySideEndDateBatchRequest;

  try {
    const data = await api.applySideEndDateBatch(body);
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
| **sideEndDateBatchRequest** | [SideEndDateBatchRequest](SideEndDateBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideEndDateBatchResponse**](SideEndDateBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## applySideNotifyRuleBatch

> SideNotifyRuleBatchResponse applySideNotifyRuleBatch(sideNotifyRuleBatchRequest, xCorrelationId, idempotencyKey)

Add and remove notification rules on many subscribers

Same computation as the preview, saved in one transaction. At most 1000 &#x60;sideIds&#x60; per call; a &#x60;filter&#x60; has no cap but needs &#x60;expectedCount&#x60;. Sends no SMS itself. Recorded in the audit trail as &#x60;sides:notify-rule-batch&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ApplySideNotifyRuleBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideNotifyRuleBatchRequest
    sideNotifyRuleBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ApplySideNotifyRuleBatchRequest;

  try {
    const data = await api.applySideNotifyRuleBatch(body);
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
| **sideNotifyRuleBatchRequest** | [SideNotifyRuleBatchRequest](SideNotifyRuleBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideNotifyRuleBatchResponse**](SideNotifyRuleBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## applySideSmsRuleBatch

> SideSmsRuleBatchResponse applySideSmsRuleBatch(sideSmsRuleBatchRequest, xCorrelationId, idempotencyKey)

Add and remove SMS rules on many subscribers

Same computation as the preview, saved in one transaction. At most 1000 &#x60;sideIds&#x60; per call; a &#x60;filter&#x60; has no cap but needs &#x60;expectedCount&#x60;. Sends no SMS itself. Recorded in the audit trail as &#x60;sides:sms-rule-batch&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ApplySideSmsRuleBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideSmsRuleBatchRequest
    sideSmsRuleBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ApplySideSmsRuleBatchRequest;

  try {
    const data = await api.applySideSmsRuleBatch(body);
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
| **sideSmsRuleBatchRequest** | [SideSmsRuleBatchRequest](SideSmsRuleBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideSmsRuleBatchResponse**](SideSmsRuleBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## applySideToleranceBatch

> SideToleranceBatchResponse applySideToleranceBatch(sideToleranceBatchRequest, xCorrelationId, idempotencyKey)

Bulk change of working-hours tolerances

Same computation as the preview, saved in one transaction. Opening and closing times are not changed and no timetable row is created. At most 1000 &#x60;sideIds&#x60; per call; a &#x60;filter&#x60; has no cap but needs &#x60;expectedCount&#x60;. Old and new values are logged per subscriber and the batch is recorded in the audit trail as &#x60;sides:tolerance-batch&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ApplySideToleranceBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideToleranceBatchRequest
    sideToleranceBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ApplySideToleranceBatchRequest;

  try {
    const data = await api.applySideToleranceBatch(body);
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
| **sideToleranceBatchRequest** | [SideToleranceBatchRequest](SideToleranceBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideToleranceBatchResponse**](SideToleranceBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## approveSide

> SideApprovalResponse approveSide(sideId, xCorrelationId, idempotencyKey, approveSideRequest)

Approve a subscriber

Marks a subscriber as approved. Only operators hold the sides:approve scope; dealers and mobile principals receive 403. CloudAlarm subscribers are rejected. Approving an already-approved subscriber returns 409.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ApproveSideOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // ApproveSideRequest (optional)
    approveSideRequest: ...,
  } satisfies ApproveSideOperationRequest;

  try {
    const data = await api.approveSide(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |
| **approveSideRequest** | [ApproveSideRequest](ApproveSideRequest.md) |  | [Optional] |

### Return type

[**SideApprovalResponse**](SideApprovalResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## batchUpdateSides

> SideBatchUpdateResponse batchUpdateSides(sideBatchUpdateRequest, xCorrelationId, idempotencyKey)

Set the same field values on many subscribers at once

Assigns panel brand/model/protocol, city/district/region, dealer, installer, customer, account type, subscriber type, comment, the signal / GPRS timeouts (&#x60;timeoutDurationMinutes&#x60;, &#x60;gprsTimeoutMinutes&#x60;; 0 or more, not clearable), GPRS on/off, GPRS module and EBS port, mobile notification, daytime-only calling (switches are not clearable) and time zone (empty inherits again); these last fields are subject to field policy, across a set of subscribers. Name the set either with &#x60;sideIds&#x60; or with &#x60;filter&#x60; — the same criteria &#x60;GET /v1/sides&#x60; takes, re-run server-side so the batch hits exactly what the search matched — but not both. Each field is tri-state: absent leaves the column alone, a value sets it, an explicit null clears it. Pass &#x60;expectedCount&#x60; with the row count the operator confirmed; when the set has changed since, nothing is written and 409 SIDE_BATCH.COUNT_MISMATCH comes back. At most 1000 subscribers per call: an explicit list longer than that is refused, a filter matching more is capped and the response says &#x60;isCapped&#x60;. &#x60;addLabelIds&#x60; / &#x60;removeLabelIds&#x60; put labels on or take them off the same resolved set (operators only, at most 1000 subscribers; the outcome is in &#x60;labels&#x60;); a request may carry only labels and no field. CloudAlarm subscribers are read-only and come back in &#x60;failures[]&#x60; rather than failing the call. Active/passive and approval are not settable here — they carry reason codes and have their own endpoints.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { BatchUpdateSidesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideBatchUpdateRequest
    sideBatchUpdateRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies BatchUpdateSidesRequest;

  try {
    const data = await api.batchUpdateSides(body);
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
| **sideBatchUpdateRequest** | [SideBatchUpdateRequest](SideBatchUpdateRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideBatchUpdateResponse**](SideBatchUpdateResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## changeSideMonitoringCenter

> SideWriteResponse changeSideMonitoringCenter(sideId, changeSideMonitoringCenterRequest, xCorrelationId, idempotencyKey)

Move a subscriber to another monitoring center

Moves the subscriber (and every partition sharing its number) to another monitoring center. Only operators whose token carries no monitoring center may do it. The number is kept unless sideNo is given and must be free in the target center. dealerId is required when the current dealer does not belong to the target center. Refused while an alarm or a waiting signal is open. The receiver binding, an account type of another center and labels the target center does not have are removed. Past signals, alarms and calls stay in the center they were recorded in.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ChangeSideMonitoringCenterOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // ChangeSideMonitoringCenterRequest
    changeSideMonitoringCenterRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ChangeSideMonitoringCenterOperationRequest;

  try {
    const data = await api.changeSideMonitoringCenter(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **changeSideMonitoringCenterRequest** | [ChangeSideMonitoringCenterRequest](ChangeSideMonitoringCenterRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideWriteResponse**](SideWriteResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## changeSideNo

> SideWriteResponse changeSideNo(sideId, changeSideNoRequest, xCorrelationId, idempotencyKey)

Move a subscriber to a free number

Gives the subscriber (and every partition sharing its number) a new SideNo. The new number must be unused in the monitoring center and not reserved by a dealer. Past signals, alarms and calls keep the number they were recorded under; signals from the panel only match once its account number is reprogrammed to the new one. CloudAlarm subscribers cannot be moved.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ChangeSideNoOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // ChangeSideNoRequest
    changeSideNoRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ChangeSideNoOperationRequest;

  try {
    const data = await api.changeSideNo(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **changeSideNoRequest** | [ChangeSideNoRequest](ChangeSideNoRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideWriteResponse**](SideWriteResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## cloneSide

> SideWriteResponse cloneSide(sideId, cloneSideRequest, xCorrelationId, idempotencyKey)

Clone a subscriber

Creates a new subscriber pre-filled from an existing one under a new SideNo. If sideNo is omitted, the next available number is allocated. The include[] array controls which child collections are copied (contacts, users, timetables, sms-config, zones, signal-types). Omitting include copies all six. monitoringCenterId copies into another centre; only operators without a centre on their token may name a centre other than the source\&#39;s (403 SIDE_CLONE.MONITORING_CENTER_FORBIDDEN). An account type that belongs to another centre is not carried over.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { CloneSideOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // CloneSideRequest
    cloneSideRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CloneSideOperationRequest;

  try {
    const data = await api.cloneSide(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **cloneSideRequest** | [CloneSideRequest](CloneSideRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideWriteResponse**](SideWriteResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createPartition

> SideWriteResponse createPartition(sideId, createPartitionRequest, xCorrelationId, idempotencyKey)

Create a partition of a subscriber

Creates a second area (partition) of the same panel: same SideNo, different PartNo. If partNo is omitted, the next free partition number is allocated. The include[] array controls which child collections are copied.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { CreatePartitionOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // CreatePartitionRequest
    createPartitionRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CreatePartitionOperationRequest;

  try {
    const data = await api.createPartition(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **createPartitionRequest** | [CreatePartitionRequest](CreatePartitionRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideWriteResponse**](SideWriteResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createSide

> SideWriteResponse createSide(createSideRequest, xCorrelationId, idempotencyKey)

Create a new subscriber

Creates a new subscriber (Side). DealerId is forced from the token for dealer principals. MonitoringCenterId is resolved from the token when not provided. If no CustomerId is given, a Customer is auto-created using CustomerName or Name.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { CreateSideOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // CreateSideRequest
    createSideRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CreateSideOperationRequest;

  try {
    const data = await api.createSide(body);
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
| **createSideRequest** | [CreateSideRequest](CreateSideRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideWriteResponse**](SideWriteResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deactivateSide

> SideStatusResponse deactivateSide(sideId, deactivateSideRequest, xCorrelationId, idempotencyKey)

Set a subscriber to passive

Deactivates (sets passive) a subscriber. Requires an ActiveCategory (reason). Creates a SideReason history row. CloudAlarm subscribers are rejected. Open alarms and waiting events are preserved (reported in sideEffects).

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { DeactivateSideOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // DeactivateSideRequest
    deactivateSideRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies DeactivateSideOperationRequest;

  try {
    const data = await api.deactivateSide(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **deactivateSideRequest** | [DeactivateSideRequest](DeactivateSideRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideStatusResponse**](SideStatusResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteSide

> deleteSide(sideId, xCorrelationId)

Delete (soft) a passive subscriber

Soft-deletes a subscriber: it disappears everywhere, its history (signals, calls, SMS) is kept, and it can be restored with POST /v1/sides/{sideId}/restore. Its number becomes free for a new subscriber. The subscriber must be passive (Active&#x3D;false). CloudAlarm subscribers cannot be deleted. GET /v1/sides/{sideId}/delete-preview shows what is linked before confirming.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { DeleteSideRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies DeleteSideRequest;

  try {
    const data = await api.deleteSide(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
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
| **204** | No Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSideAgreements

> Array&lt;SideAgreementItem&gt; getSideAgreements(sideId, xCorrelationId)

List agreements for a subscriber

Ordered by start date descending.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideAgreementsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideAgreementsRequest;

  try {
    const data = await api.getSideAgreements(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideAgreementItem&gt;**](SideAgreementItem.md)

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


## getSideById

> SideDetailResponse getSideById(sideId, xCorrelationId)

Get subscriber detail by ID

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideByIdRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideByIdRequest;

  try {
    const data = await api.getSideById(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideDetailResponse**](SideDetailResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSideContacts

> Array&lt;SideContactItem&gt; getSideContacts(sideId, xCorrelationId)

List contacts for a subscriber

Ordered by row number, then name.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideContactsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideContactsRequest;

  try {
    const data = await api.getSideContacts(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideContactItem&gt;**](SideContactItem.md)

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


## getSideControls

> Array&lt;SideControlItem&gt; getSideControls(sideId, xCorrelationId)

List control records for a subscriber

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideControlsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideControlsRequest;

  try {
    const data = await api.getSideControls(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideControlItem&gt;**](SideControlItem.md)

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


## getSideDeletePreview

> DeletePreviewResponse getSideDeletePreview(sideId, xCorrelationId)

Preview what deleting a subscriber affects

Read-only. Lists the rows linked to the subscriber that stay as history after the delete (signals, calls, SMS, contacts, ...) and any blockers (subscriber still active, CloudAlarm). The delete is soft, so the subscriber can be restored.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideDeletePreviewRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideDeletePreviewRequest;

  try {
    const data = await api.getSideDeletePreview(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**DeletePreviewResponse**](DeletePreviewResponse.md)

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
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSideDocuments

> Array&lt;SideDocumentItem&gt; getSideDocuments(sideId, xCorrelationId)

List document metadata for a subscriber

Returns metadata only (no file content). Ordered by record date descending.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideDocumentsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideDocumentsRequest;

  try {
    const data = await api.getSideDocuments(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideDocumentItem&gt;**](SideDocumentItem.md)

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


## getSideEffectiveHolidays

> Array&lt;EffectiveSideHolidayItem&gt; getSideEffectiveHolidays(sideId, xCorrelationId)

List every holiday the Engine applies to a subscriber

The subscriber\&#39;s own holidays (&#x60;source &#x3D; side&#x60;) plus the reference holidays inherited through its side type\&#39;s holiday types (&#x60;source &#x3D; sideType&#x60;), in calendar order (month, then day).

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideEffectiveHolidaysRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideEffectiveHolidaysRequest;

  try {
    const data = await api.getSideEffectiveHolidays(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;EffectiveSideHolidayItem&gt;**](EffectiveSideHolidayItem.md)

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


## getSideHolidays

> Array&lt;SideHolidayItem&gt; getSideHolidays(sideId, xCorrelationId)

List holidays for a subscriber

Ordered by start date.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideHolidaysRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideHolidaysRequest;

  try {
    const data = await api.getSideHolidays(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideHolidayItem&gt;**](SideHolidayItem.md)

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


## getSideMails

> Array&lt;SideMailItem&gt; getSideMails(sideId, xCorrelationId)

List e-mail notification rules for a subscriber

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideMailsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideMailsRequest;

  try {
    const data = await api.getSideMails(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideMailItem&gt;**](SideMailItem.md)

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


## getSideNotes

> Array&lt;SideNoteItem&gt; getSideNotes(sideId, important, xCorrelationId)

List notes for a subscriber

Ordered by record date descending. Filter with &#x60;?important&#x3D;true&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideNotesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // boolean (optional)
    important: true,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideNotesRequest;

  try {
    const data = await api.getSideNotes(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **important** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideNoteItem&gt;**](SideNoteItem.md)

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


## getSideSignalTypes

> Array&lt;SideSignalTypeItem&gt; getSideSignalTypes(sideId, xCorrelationId)

List signal type overrides for a subscriber

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideSignalTypesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideSignalTypesRequest;

  try {
    const data = await api.getSideSignalTypes(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideSignalTypeItem&gt;**](SideSignalTypeItem.md)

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


## getSideSignals

> SideSignalHistoryItemPagedResult getSideSignals(id, page, pageSize, xCorrelationId)

Get signal history for a subscriber

Returns signal events for the specified subscriber, ordered by signal date descending. Supports pagination via &#x60;page&#x60;/&#x60;pageSize&#x60; query parameters. When pagination params are omitted, returns at most 128 items as a flat array for backward compatibility.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideSignalsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    id: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    page: 56,
    // number (optional)
    pageSize: 56,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideSignalsRequest;

  try {
    const data = await api.getSideSignals(body);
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
| **id** | `string` |  | [Defaults to `undefined`] |
| **page** | `number` |  | [Optional] [Defaults to `undefined`] |
| **pageSize** | `number` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideSignalHistoryItemPagedResult**](SideSignalHistoryItemPagedResult.md)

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


## getSideSimCards

> Array&lt;SimCardItem&gt; getSideSimCards(sideId, xCorrelationId)

List SIM cards for a subscriber

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideSimCardsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideSimCardsRequest;

  try {
    const data = await api.getSideSimCards(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SimCardItem&gt;**](SimCardItem.md)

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


## getSideSmsConfig

> Array&lt;SideSmsConfigItem&gt; getSideSmsConfig(sideId, xCorrelationId)

List SMS notification rules for a subscriber

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideSmsConfigRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideSmsConfigRequest;

  try {
    const data = await api.getSideSmsConfig(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideSmsConfigItem&gt;**](SideSmsConfigItem.md)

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


## getSideTimetables

> Array&lt;TimeTableItem&gt; getSideTimetables(sideId, xCorrelationId)

List timetable entries for a subscriber

Opening/closing times are returned as &#x60;HH:mm&#x60; strings (converted from seconds-of-day). Early/late tolerance values are in seconds. Day uses ISO numbering (Monday&#x3D;1, Sunday&#x3D;7).

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideTimetablesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideTimetablesRequest;

  try {
    const data = await api.getSideTimetables(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;TimeTableItem&gt;**](TimeTableItem.md)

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


## getSideUsers

> Array&lt;SideUserItem&gt; getSideUsers(sideId, xCorrelationId)

List users (key holders) for a subscriber

Ordered by user number, then name.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideUsersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideUsersRequest;

  try {
    const data = await api.getSideUsers(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideUserItem&gt;**](SideUserItem.md)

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


## getSideZones

> Array&lt;SideZoneItem&gt; getSideZones(sideId, xCorrelationId)

List zones for a subscriber

Ordered by zone number, then name.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSideZonesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSideZonesRequest;

  try {
    const data = await api.getSideZones(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;SideZoneItem&gt;**](SideZoneItem.md)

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


## getSides

> SideListItemPagedResult getSides(q, active, approved, dealerId, cursor, limit, page, pageSize, offset, sort, cityId, districtId, regionId, brandId, modelId, protocolId, accountTypeId, businessSectorId, communicationTypeId, sideTypeId, monitoringCenterId, installerId, receiverId, labelId, customerId, dealerIds, cityIdNot, districtIdNot, regionIdNot, brandIdNot, modelIdNot, protocolIdNot, accountTypeIdNot, businessSectorIdNot, communicationTypeIdNot, sideTypeIdNot, monitoringCenterIdNot, installerIdNot, receiverIdNot, labelIdNot, customerIdNot, dealerIdNot, name, nameNot, address, addressNot, serialNumber, serialNumberNot, comment, commentNot, phone, phoneNot, isOpen, cloudAlarm, neverSignalled, sideNoFrom, sideNoTo, installDateFrom, installDateTo, startDateFrom, startDateTo, endDateFrom, endDateTo, lastSignalFrom, lastSignalTo, xCorrelationId)

List subscribers with filtering, sorting and pagination

Returns a paginated list of subscribers visible to the current user. Operators see sides scoped to their monitoring center; dealers see only their own sides. Default sort is by start date descending. Supports multi-field sort via &#x60;sort&#x60; parameter (e.g. &#x60;-startDate,sideNo&#x60;). Advanced search: every id dimension (&#x60;brandId&#x60;, &#x60;modelId&#x60;, &#x60;protocolId&#x60;, &#x60;cityId&#x60;, &#x60;districtId&#x60;, &#x60;regionId&#x60;, &#x60;accountTypeId&#x60;, &#x60;sideTypeId&#x60;, &#x60;monitoringCenterId&#x60;, &#x60;installerId&#x60;, &#x60;receiverId&#x60;, &#x60;customerId&#x60;, &#x60;dealerIds&#x60;) takes a comma-separated list and has a &#x60;...Not&#x60; counterpart that excludes instead of includes. Within one dimension the values are OR\&#39;ed, dimensions are AND\&#39;ed, and excluding a dimension never drops rows that have no value for it at all. &#x60;name&#x60;, &#x60;address&#x60;, &#x60;serialNumber&#x60;, &#x60;comment&#x60; and &#x60;phone&#x60; are substring matches with the same &#x60;...Not&#x60; counterparts; &#x60;sideNoFrom&#x60;/&#x60;To&#x60;, &#x60;installDateFrom&#x60;/&#x60;To&#x60;, &#x60;startDateFrom&#x60;/&#x60;To&#x60;, &#x60;endDateFrom&#x60;/&#x60;To&#x60; and &#x60;lastSignalFrom&#x60;/&#x60;To&#x60; are inclusive ranges. &#x60;labelId&#x60; / &#x60;labelIdNot&#x60; take label ids (&#x60;/v1/reference/labels&#x60;): subscribers carrying any of them, or none of them. Filtering or sorting by a field the caller\&#39;s role cannot see (D77) is refused with 403.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetSidesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string (optional)
    q: q_example,
    // boolean (optional)
    active: true,
    // boolean (optional)
    approved: true,
    // string (optional)
    dealerId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string (optional)
    cursor: cursor_example,
    // number (optional)
    limit: 56,
    // number (optional)
    page: 56,
    // number (optional)
    pageSize: 56,
    // number (optional)
    offset: 56,
    // string (optional)
    sort: sort_example,
    // string (optional)
    cityId: cityId_example,
    // string (optional)
    districtId: districtId_example,
    // string (optional)
    regionId: regionId_example,
    // string (optional)
    brandId: brandId_example,
    // string (optional)
    modelId: modelId_example,
    // string (optional)
    protocolId: protocolId_example,
    // string (optional)
    accountTypeId: accountTypeId_example,
    // string (optional)
    businessSectorId: businessSectorId_example,
    // string (optional)
    communicationTypeId: communicationTypeId_example,
    // string (optional)
    sideTypeId: sideTypeId_example,
    // string (optional)
    monitoringCenterId: monitoringCenterId_example,
    // string (optional)
    installerId: installerId_example,
    // string (optional)
    receiverId: receiverId_example,
    // string (optional)
    labelId: labelId_example,
    // string (optional)
    customerId: customerId_example,
    // string (optional)
    dealerIds: dealerIds_example,
    // string (optional)
    cityIdNot: cityIdNot_example,
    // string (optional)
    districtIdNot: districtIdNot_example,
    // string (optional)
    regionIdNot: regionIdNot_example,
    // string (optional)
    brandIdNot: brandIdNot_example,
    // string (optional)
    modelIdNot: modelIdNot_example,
    // string (optional)
    protocolIdNot: protocolIdNot_example,
    // string (optional)
    accountTypeIdNot: accountTypeIdNot_example,
    // string (optional)
    businessSectorIdNot: businessSectorIdNot_example,
    // string (optional)
    communicationTypeIdNot: communicationTypeIdNot_example,
    // string (optional)
    sideTypeIdNot: sideTypeIdNot_example,
    // string (optional)
    monitoringCenterIdNot: monitoringCenterIdNot_example,
    // string (optional)
    installerIdNot: installerIdNot_example,
    // string (optional)
    receiverIdNot: receiverIdNot_example,
    // string (optional)
    labelIdNot: labelIdNot_example,
    // string (optional)
    customerIdNot: customerIdNot_example,
    // string (optional)
    dealerIdNot: dealerIdNot_example,
    // string (optional)
    name: name_example,
    // string (optional)
    nameNot: nameNot_example,
    // string (optional)
    address: address_example,
    // string (optional)
    addressNot: addressNot_example,
    // string (optional)
    serialNumber: serialNumber_example,
    // string (optional)
    serialNumberNot: serialNumberNot_example,
    // string (optional)
    comment: comment_example,
    // string (optional)
    commentNot: commentNot_example,
    // string (optional)
    phone: phone_example,
    // string (optional)
    phoneNot: phoneNot_example,
    // boolean (optional)
    isOpen: true,
    // boolean (optional)
    cloudAlarm: true,
    // boolean (optional)
    neverSignalled: true,
    // number (optional)
    sideNoFrom: 56,
    // number (optional)
    sideNoTo: 56,
    // Date (optional)
    installDateFrom: 2013-10-20T19:20:30+01:00,
    // Date (optional)
    installDateTo: 2013-10-20T19:20:30+01:00,
    // Date (optional)
    startDateFrom: 2013-10-20T19:20:30+01:00,
    // Date (optional)
    startDateTo: 2013-10-20T19:20:30+01:00,
    // Date (optional)
    endDateFrom: 2013-10-20T19:20:30+01:00,
    // Date (optional)
    endDateTo: 2013-10-20T19:20:30+01:00,
    // Date (optional)
    lastSignalFrom: 2013-10-20T19:20:30+01:00,
    // Date (optional)
    lastSignalTo: 2013-10-20T19:20:30+01:00,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidesRequest;

  try {
    const data = await api.getSides(body);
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
| **active** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **approved** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **dealerId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **cursor** | `string` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `undefined`] |
| **page** | `number` |  | [Optional] [Defaults to `undefined`] |
| **pageSize** | `number` |  | [Optional] [Defaults to `undefined`] |
| **offset** | `number` |  | [Optional] [Defaults to `undefined`] |
| **sort** | `string` |  | [Optional] [Defaults to `undefined`] |
| **cityId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **districtId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **regionId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **brandId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **modelId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **protocolId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **accountTypeId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **businessSectorId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **communicationTypeId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **sideTypeId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **monitoringCenterId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **installerId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **receiverId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **labelId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **customerId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **dealerIds** | `string` |  | [Optional] [Defaults to `undefined`] |
| **cityIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **districtIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **regionIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **brandIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **modelIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **protocolIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **accountTypeIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **businessSectorIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **communicationTypeIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **sideTypeIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **monitoringCenterIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **installerIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **receiverIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **labelIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **customerIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **dealerIdNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **name** | `string` |  | [Optional] [Defaults to `undefined`] |
| **nameNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **address** | `string` |  | [Optional] [Defaults to `undefined`] |
| **addressNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **serialNumber** | `string` |  | [Optional] [Defaults to `undefined`] |
| **serialNumberNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **comment** | `string` |  | [Optional] [Defaults to `undefined`] |
| **commentNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **phone** | `string` |  | [Optional] [Defaults to `undefined`] |
| **phoneNot** | `string` |  | [Optional] [Defaults to `undefined`] |
| **isOpen** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **cloudAlarm** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **neverSignalled** | `boolean` |  | [Optional] [Defaults to `undefined`] |
| **sideNoFrom** | `number` |  | [Optional] [Defaults to `undefined`] |
| **sideNoTo** | `number` |  | [Optional] [Defaults to `undefined`] |
| **installDateFrom** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **installDateTo** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **startDateFrom** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **startDateTo** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **endDateFrom** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **endDateTo** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **lastSignalFrom** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **lastSignalTo** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideListItemPagedResult**](SideListItemPagedResult.md)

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


## getUnapprovedSides

> SideListItemPagedResult getUnapprovedSides(cursor, limit, page, pageSize, offset, xCorrelationId)

List unapproved active subscribers

Returns subscribers where &#x60;approved &#x3D; false&#x60; and &#x60;active !&#x3D; false&#x60;, sorted by start date descending. Used by the approval workflow.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { GetUnapprovedSidesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string (optional)
    cursor: cursor_example,
    // number (optional)
    limit: 56,
    // number (optional)
    page: 56,
    // number (optional)
    pageSize: 56,
    // number (optional)
    offset: 56,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetUnapprovedSidesRequest;

  try {
    const data = await api.getUnapprovedSides(body);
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
| **cursor** | `string` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `undefined`] |
| **page** | `number` |  | [Optional] [Defaults to `undefined`] |
| **pageSize** | `number` |  | [Optional] [Defaults to `undefined`] |
| **offset** | `number` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideListItemPagedResult**](SideListItemPagedResult.md)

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


## listDeletedSides

> DeletedSideListItemPagedResult listDeletedSides(q, cursor, limit, offset, xCorrelationId)

List deleted subscribers

Soft-deleted subscribers visible to the caller, newest deletion first. &#x60;q&#x60; matches the subscriber number exactly or the name partially.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { ListDeletedSidesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string (optional)
    q: q_example,
    // string (optional)
    cursor: cursor_example,
    // number (optional)
    limit: 56,
    // number (optional)
    offset: 56,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies ListDeletedSidesRequest;

  try {
    const data = await api.listDeletedSides(body);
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
| **cursor** | `string` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `undefined`] |
| **offset** | `number` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**DeletedSideListItemPagedResult**](DeletedSideListItemPagedResult.md)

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


## previewSideDeactivateBatch

> SideDeactivateBatchResponse previewSideDeactivateBatch(sideDeactivateBatchRequest, xCorrelationId, idempotencyKey)

Preview: make many subscribers passive

Computes the outcome per subscriber without saving or sending anything. Each subscriber is deactivated exactly as by the single call, with the same reason and note (both required to apply): history row, live event and status mails. Already passive, unknown and CloudAlarm subscribers come back in &#x60;failures[]&#x60;. At most 500 subscribers per call. &#x60;mail&#x60; counts the mails per audience.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { PreviewSideDeactivateBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideDeactivateBatchRequest
    sideDeactivateBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies PreviewSideDeactivateBatchRequest;

  try {
    const data = await api.previewSideDeactivateBatch(body);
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
| **sideDeactivateBatchRequest** | [SideDeactivateBatchRequest](SideDeactivateBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideDeactivateBatchResponse**](SideDeactivateBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## previewSideEndDateBatch

> SideEndDateBatchResponse previewSideEndDateBatch(sideEndDateBatchRequest, xCorrelationId, idempotencyKey)

Preview a bulk change of subscription end dates

Computes the new &#x60;EndDate&#x60; of each selected subscriber without saving. &#x60;mode&#x60; is &#x60;set&#x60; (writes &#x60;date&#x60;) or &#x60;extend&#x60; (adds &#x60;years&#x60; / &#x60;months&#x60; to the current end date, or to today when it is empty or already past). Unknown or out-of-scope ids and read-only CloudAlarm subscribers come back in &#x60;failures[]&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { PreviewSideEndDateBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideEndDateBatchRequest
    sideEndDateBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies PreviewSideEndDateBatchRequest;

  try {
    const data = await api.previewSideEndDateBatch(body);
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
| **sideEndDateBatchRequest** | [SideEndDateBatchRequest](SideEndDateBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideEndDateBatchResponse**](SideEndDateBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## previewSideNotifyRuleBatch

> SideNotifyRuleBatchResponse previewSideNotifyRuleBatch(sideNotifyRuleBatchRequest, xCorrelationId, idempotencyKey)

Preview adding and removing notification rules on many subscribers

Computes what the template would change, without saving. One section per channel (&#x60;sms&#x60;, &#x60;email&#x60;, &#x60;mobile&#x60;, &#x60;ivr&#x60;), each with the alarm categories to add and to remove; &#x60;ivr&#x60; can also stop calls. &#x60;estimatedDailySms&#x60; and &#x60;estimatedDailyCalls&#x60; are the volume the added rules would bring, from the signals of the last 7 days. A subscriber without mobile rules gets every signal pushed: &#x60;mobileNarrowedCount&#x60; counts those that will get only the added categories. Dealers may send &#x60;sms&#x60; and &#x60;email&#x60; only. Unknown or out-of-scope ids and read-only CloudAlarm subscribers come back in &#x60;failures[]&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { PreviewSideNotifyRuleBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideNotifyRuleBatchRequest
    sideNotifyRuleBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies PreviewSideNotifyRuleBatchRequest;

  try {
    const data = await api.previewSideNotifyRuleBatch(body);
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
| **sideNotifyRuleBatchRequest** | [SideNotifyRuleBatchRequest](SideNotifyRuleBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideNotifyRuleBatchResponse**](SideNotifyRuleBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## previewSideSmsRuleBatch

> SideSmsRuleBatchResponse previewSideSmsRuleBatch(sideSmsRuleBatchRequest, xCorrelationId, idempotencyKey)

Preview adding and removing SMS rules on many subscribers

Computes what the template would change, without saving. &#x60;addCategoryIds&#x60; get a rule for each recipient (&#x60;firstContact&#x60;, &#x60;allContacts&#x60; or &#x60;smsRecipients&#x60;) unless that contact or number already has one; &#x60;removeCategoryIds&#x60; lose all their SMS rules. &#x60;estimatedDailySms&#x60; is the volume the added rules would send, from the signals of the last 7 days. Unknown or out-of-scope ids and read-only CloudAlarm subscribers come back in &#x60;failures[]&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { PreviewSideSmsRuleBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideSmsRuleBatchRequest
    sideSmsRuleBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies PreviewSideSmsRuleBatchRequest;

  try {
    const data = await api.previewSideSmsRuleBatch(body);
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
| **sideSmsRuleBatchRequest** | [SideSmsRuleBatchRequest](SideSmsRuleBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideSmsRuleBatchResponse**](SideSmsRuleBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## previewSideToleranceBatch

> SideToleranceBatchResponse previewSideToleranceBatch(sideToleranceBatchRequest, xCorrelationId, idempotencyKey)

Preview a bulk change of working-hours tolerances

Computes which timetable days would change, without saving. Each of &#x60;openingLate&#x60;, &#x60;closingLate&#x60; and &#x60;openingEarly&#x60; is left alone when absent; &#x60;set&#x60; writes &#x60;minutes&#x60;, &#x60;off&#x60; (late opening / late closing only) clears the tolerance so the late signal is no longer produced. &#x60;set&#x60; only fills empty (or 0) tolerances unless &#x60;overwriteExisting&#x60; is true. Days without a timetable row or opening time and days marked closed are skipped and counted in &#x60;skipped&#x60;. Unknown or out-of-scope ids and read-only CloudAlarm subscribers come back in &#x60;failures[]&#x60;.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { PreviewSideToleranceBatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // SideToleranceBatchRequest
    sideToleranceBatchRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies PreviewSideToleranceBatchRequest;

  try {
    const data = await api.previewSideToleranceBatch(body);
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
| **sideToleranceBatchRequest** | [SideToleranceBatchRequest](SideToleranceBatchRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideToleranceBatchResponse**](SideToleranceBatchResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## restoreSide

> restoreSide(sideId, xCorrelationId, idempotencyKey)

Restore a deleted subscriber

Brings a soft-deleted subscriber back (still passive), together with its customer when that was deleted too. 409 SIDE.SIDE_NO_DUPLICATE when another subscriber took its number meanwhile.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { RestoreSideRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies RestoreSideRequest;

  try {
    const data = await api.restoreSide(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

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
| **204** | No Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## sendSidePanelCommand

> SidePanelCommandResponse sendSidePanelCommand(sideId, sidePanelCommandRequest, xCorrelationId, idempotencyKey)

Arm, home-arm or disarm the subscriber\&#39;s panel

Sends an arm (away), stayArm (home) or disarm command to the subscriber\&#39;s panel right away, through the same senders the mobile app uses (EBS, Prosec, Meian). Only available when the deployment sets armikom__remoteArm__enabled&#x3D;true (404 PANEL_COMMAND.FEATURE_DISABLED otherwise; GET /v1/auth/me reports remoteArmEnabled). The subscriber must allow remote management. Prosec panels need the panel password; when omitted the default is used.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { SendSidePanelCommandRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelCommandRequest
    sidePanelCommandRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies SendSidePanelCommandRequest;

  try {
    const data = await api.sendSidePanelCommand(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **sidePanelCommandRequest** | [SidePanelCommandRequest](SidePanelCommandRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelCommandResponse**](SidePanelCommandResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateSide

> SideWriteResponse updateSide(sideId, updateSideRequest, xCorrelationId)

Update an existing subscriber

Updates fields on the subscriber. CloudAlarm subscribers are read-only and will be rejected. Active status cannot be changed here — use the status endpoint (F3.3). Dealer principals cannot change DealerId.

### Example

```ts
import {
  Configuration,
  SubscribersApi,
} from '';
import type { UpdateSideOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscribersApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateSideRequest
    updateSideRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies UpdateSideOperationRequest;

  try {
    const data = await api.updateSide(body);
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
| **sideId** | `string` |  | [Defaults to `undefined`] |
| **updateSideRequest** | [UpdateSideRequest](UpdateSideRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SideWriteResponse**](SideWriteResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

