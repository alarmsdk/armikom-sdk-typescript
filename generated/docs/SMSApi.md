# SMSApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**bulkSendSms**](SMSApi.md#bulksendsmsoperation) | **POST** /v1/sides/batch-sms | Queue SMS messages for multiple subscribers at once |
| [**getEffectiveMessageTemplate**](SMSApi.md#geteffectivemessagetemplate) | **GET** /v1/message-templates/effective | Get the template text that currently applies to a notification |
| [**getSignalEventSmsTemplate**](SMSApi.md#getsignaleventsmstemplate) | **GET** /v1/signal-events/{id}/sms-template | Get SMS template for a signal event |
| [**listSmsSenders**](SMSApi.md#listsmssenders) | **GET** /v1/sms/senders | List the SMS accounts a free SMS can be sent from |
| [**sendFreeSms**](SMSApi.md#sendfreesms) | **POST** /v1/sms/free | Queue one SMS text for a list of phone numbers |
| [**sendSideSms**](SMSApi.md#sendsidesms) | **POST** /v1/sides/{sideId}/sms | Queue SMS messages for a subscriber\&#39;s contacts |



## bulkSendSms

> BulkSendSmsResponse bulkSendSms(bulkSendSmsRequest, xCorrelationId, idempotencyKey)

Queue SMS messages for multiple subscribers at once

Sends the same SMS text to many subscribers. The target is named by sideIds or by filter (same criteria as GET /v1/sides). Recipients per subscriber are resolved server-side: \&#39;first-contact\&#39; uses Phone1 of the first contact, \&#39;sms-contacts\&#39; uses all contacts defined in the subscriber\&#39;s SideSms notification rules. At most 1000 subscribers per call.

### Example

```ts
import {
  Configuration,
  SMSApi,
} from '';
import type { BulkSendSmsOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SMSApi(config);

  const body = {
    // BulkSendSmsRequest
    bulkSendSmsRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies BulkSendSmsOperationRequest;

  try {
    const data = await api.bulkSendSms(body);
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
| **bulkSendSmsRequest** | [BulkSendSmsRequest](BulkSendSmsRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**BulkSendSmsResponse**](BulkSendSmsResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getEffectiveMessageTemplate

> EffectiveMessageTemplate getEffectiveMessageTemplate(channel, kind, xCorrelationId)

Get the template text that currently applies to a notification

For non-alarm kinds, e.g. channel&#x3D;sms&amp;kind&#x3D;mobilePasswordReset. Placeholders are not filled in.

### Example

```ts
import {
  Configuration,
  SMSApi,
} from '';
import type { GetEffectiveMessageTemplateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SMSApi(config);

  const body = {
    // string (optional)
    channel: channel_example,
    // string (optional)
    kind: kind_example,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetEffectiveMessageTemplateRequest;

  try {
    const data = await api.getEffectiveMessageTemplate(body);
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
| **channel** | `string` |  | [Optional] [Defaults to `undefined`] |
| **kind** | `string` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**EffectiveMessageTemplate**](EffectiveMessageTemplate.md)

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


## getSignalEventSmsTemplate

> SmsTemplateResponse getSignalEventSmsTemplate(id, xCorrelationId)

Get SMS template for a signal event

Returns a pre-formatted SMS body using the subscriber\&#39;s side number, name, event name, and event time rendered in the subscriber\&#39;s timezone. Also returns the contact list ordered by RowNo. Phone numbers in this response are personal data, gated on sms:send scope. When the side has exactly one contact, \&#39;preselected\&#39; is true as a client hint.

### Example

```ts
import {
  Configuration,
  SMSApi,
} from '';
import type { GetSignalEventSmsTemplateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SMSApi(config);

  const body = {
    // string
    id: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSignalEventSmsTemplateRequest;

  try {
    const data = await api.getSignalEventSmsTemplate(body);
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
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SmsTemplateResponse**](SmsTemplateResponse.md)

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


## listSmsSenders

> SmsSenderListResponse listSmsSenders(xCorrelationId)

List the SMS accounts a free SMS can be sent from

The usable SMS profiles and the monitoring centres\&#39; own SMS accounts the caller may send from, each with the sender name (originator) recipients see. A user bound to a monitoring centre sees that centre\&#39;s accounts; a user bound to a dealer sees only the dealer\&#39;s own profile. Credentials are never returned. Also returns the text and recipient limits of POST /v1/sms/free.

### Example

```ts
import {
  Configuration,
  SMSApi,
} from '';
import type { ListSmsSendersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SMSApi(config);

  const body = {
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies ListSmsSendersRequest;

  try {
    const data = await api.listSmsSenders(body);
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

[**SmsSenderListResponse**](SmsSenderListResponse.md)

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


## sendFreeSms

> FreeSmsResponse sendFreeSms(freeSmsRequest, xCorrelationId, idempotencyKey)

Queue one SMS text for a list of phone numbers

Free SMS: sends the same text to phone numbers that belong to no subscriber, from the sender picked out of GET /v1/sms/senders (smsSettingId + monitoringCenterId; smsSettingId omitted for the centre\&#39;s own account). Only Turkish mobile numbers are accepted, in any usual spelling; they are normalised to 05XXXXXXXXX and duplicates are sent once. One invalid number rejects the whole request with SMS.FREE_INVALID_PHONES and nothing is sent. At most 1000 numbers per call. The messages are queued; the Engine sends them within seconds.

### Example

```ts
import {
  Configuration,
  SMSApi,
} from '';
import type { SendFreeSmsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SMSApi(config);

  const body = {
    // FreeSmsRequest
    freeSmsRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies SendFreeSmsRequest;

  try {
    const data = await api.sendFreeSms(body);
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
| **freeSmsRequest** | [FreeSmsRequest](FreeSmsRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**FreeSmsResponse**](FreeSmsResponse.md)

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
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## sendSideSms

> SendSmsResponse sendSideSms(sideId, sendSmsRequest, xCorrelationId, idempotencyKey)

Queue SMS messages for a subscriber\&#39;s contacts

Resolves recipient phone numbers from the subscriber\&#39;s contacts and inserts rows into the SMS queue table. SmsService polls the table every 5 seconds and dispatches via SmsSenderFactory. Recipients can be \&#39;first-contact\&#39; (default), \&#39;explicit\&#39; (provide Phones), or \&#39;contacts\&#39; (provide ContactIds). All three phone numbers (Phone1, Phone2, Phone3) are used when populated and distinct. The \&#39;recall\&#39; and \&#39;note\&#39; fields are stored but no call-back system consumes them today.

### Example

```ts
import {
  Configuration,
  SMSApi,
} from '';
import type { SendSideSmsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SMSApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SendSmsRequest
    sendSmsRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies SendSideSmsRequest;

  try {
    const data = await api.sendSideSms(body);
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
| **sendSmsRequest** | [SendSmsRequest](SendSmsRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SendSmsResponse**](SendSmsResponse.md)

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
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

