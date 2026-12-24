# SubscriberPanelDeviceApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**claimSidePanel**](SubscriberPanelDeviceApi.md#claimsidepanel) | **POST** /v1/sides/{sideId}/panel/device/claim | Give an Armikom Panel to the subscriber |
| [**createSidePanelUser**](SubscriberPanelDeviceApi.md#createsidepaneluser) | **POST** /v1/sides/{sideId}/panel/device/users | Add a panel user |
| [**deleteSidePanelUser**](SubscriberPanelDeviceApi.md#deletesidepaneluser) | **DELETE** /v1/sides/{sideId}/panel/device/users/{userNo} | Delete a panel user |
| [**getSidePanelDevice**](SubscriberPanelDeviceApi.md#getsidepaneldevice) | **GET** /v1/sides/{sideId}/panel/device | Armikom Panel: identity, connection, power, faults, arm state |
| [**getSidePanelDeviceSensors**](SubscriberPanelDeviceApi.md#getsidepaneldevicesensors) | **GET** /v1/sides/{sideId}/panel/device/sensors | Paired sensors with battery, signal and state |
| [**getSidePanelEvents**](SubscriberPanelDeviceApi.md#getsidepanelevents) | **GET** /v1/sides/{sideId}/panel/device/events | The panel\&#39;s event log, newest first |
| [**getSidePanelPairing**](SubscriberPanelDeviceApi.md#getsidepanelpairing) | **GET** /v1/sides/{sideId}/panel/device/pairing | Is the panel looking for sensors, and which ones joined |
| [**getSidePanelSettings**](SubscriberPanelDeviceApi.md#getsidepanelsettings) | **GET** /v1/sides/{sideId}/panel/device/settings | Panel settings: timing, partitions, zones, sensors, users, network |
| [**getSidePanelTelemetry**](SubscriberPanelDeviceApi.md#getsidepaneltelemetry) | **GET** /v1/sides/{sideId}/panel/device/telemetry | Health reports of the panel, newest first |
| [**handOverSidePanel**](SubscriberPanelDeviceApi.md#handoversidepanel) | **POST** /v1/sides/{sideId}/panel/device/handover | Hand the installation over to the customer |
| [**refreshSidePanelDevice**](SubscriberPanelDeviceApi.md#refreshsidepaneldevice) | **POST** /v1/sides/{sideId}/panel/device/refresh | Ask the panel for its state now |
| [**releaseSidePanel**](SubscriberPanelDeviceApi.md#releasesidepanel) | **DELETE** /v1/sides/{sideId}/panel/device/claim | Take the panel off the subscriber and free it |
| [**removeSidePanelDeviceSensor**](SubscriberPanelDeviceApi.md#removesidepaneldevicesensor) | **DELETE** /v1/sides/{sideId}/panel/device/sensors/{sensorNo} | Remove a sensor from the panel |
| [**restartSidePanel**](SubscriberPanelDeviceApi.md#restartsidepanel) | **POST** /v1/sides/{sideId}/panel/device/restart | Restart the panel |
| [**sendSidePanelTestSignal**](SubscriberPanelDeviceApi.md#sendsidepaneltestsignal) | **POST** /v1/sides/{sideId}/panel/device/test-signal | Make the panel send a test signal to the centre |
| [**setSidePanelTechnicianAccess**](SubscriberPanelDeviceApi.md#setsidepaneltechnicianaccess) | **PUT** /v1/sides/{sideId}/panel/device/technician-access | Let a technician change the panel for a while (customer only) |
| [**setSidePanelWalkTest**](SubscriberPanelDeviceApi.md#setsidepanelwalktest) | **PUT** /v1/sides/{sideId}/panel/device/walk-test | Start or end the walk test |
| [**silenceSidePanelSiren**](SubscriberPanelDeviceApi.md#silencesidepanelsiren) | **POST** /v1/sides/{sideId}/panel/device/silence | Silence the siren without disarming |
| [**startSidePanelPairing**](SubscriberPanelDeviceApi.md#startsidepanelpairing) | **POST** /v1/sides/{sideId}/panel/device/pairing | Look for new sensors |
| [**stopSidePanelPairing**](SubscriberPanelDeviceApi.md#stopsidepanelpairing) | **DELETE** /v1/sides/{sideId}/panel/device/pairing | Stop looking for sensors |
| [**testSidePanelSiren**](SubscriberPanelDeviceApi.md#testsidepanelsiren) | **POST** /v1/sides/{sideId}/panel/device/siren-test | Sound the siren for a few seconds |
| [**updateSidePanelDeviceSensor**](SubscriberPanelDeviceApi.md#updatesidepaneldevicesensor) | **PATCH** /v1/sides/{sideId}/panel/device/sensors/{sensorNo} | Rename a sensor, move it to a zone, enable or disable it |
| [**updateSidePanelSettings**](SubscriberPanelDeviceApi.md#updatesidepanelsettings) | **PATCH** /v1/sides/{sideId}/panel/device/settings | Change panel settings |
| [**updateSidePanelUser**](SubscriberPanelDeviceApi.md#updatesidepaneluser) | **PATCH** /v1/sides/{sideId}/panel/device/users/{userNo} | Change a panel user, or the user\&#39;s code |



## claimSidePanel

> SidePanelClaimResponse claimSidePanel(sideId, sidePanelClaimRequest, xCorrelationId, idempotencyKey)

Give an Armikom Panel to the subscriber

Takes the serial number and claim code from the panel\&#39;s QR label, binds the panel to this centre in the device registry, then sets the subscriber\&#39;s serial number and panel module (80). The only way for a dealer to attach a panel: the ordinary subscriber update refuses it. A mobile user may claim only on the CloudAlarm centre, for their own subscriber. 422 PANEL_DEVICE.SERIAL_INVALID (not a serial number), 422 PANEL_DEVICE.CLAIM_CODE_INVALID (wrong code or unknown serial number; which of the two is not told), 429 PANEL_DEVICE.CLAIM_LIMITED (too many wrong codes, wait 15 minutes), 409 PANEL_DEVICE.ALREADY_CLAIMED (another centre has it), 409 PANEL_DEVICE.SERIAL_IN_USE (another subscriber of this centre has it), 409 PANEL_DEVICE.SUBSCRIBER_HAS_PANEL, 409 PANEL_DEVICE.REVOKED, 503 PANEL_DEVICE.REGISTRY_UNAVAILABLE.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { ClaimSidePanelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelClaimRequest
    sidePanelClaimRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ClaimSidePanelRequest;

  try {
    const data = await api.claimSidePanel(body);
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
| **sidePanelClaimRequest** | [SidePanelClaimRequest](SidePanelClaimRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelClaimResponse**](SidePanelClaimResponse.md)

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
| **429** | Too Many Requests |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createSidePanelUser

> SidePanelSettingsUpdateResponse createSidePanelUser(sideId, sidePanelUserCreateRequest, xCorrelationId, idempotencyKey)

Add a panel user

For the customer, and for a technician until handover. The user number is returned as &#x60;assignedNo&#x60;. Codes are written to the panel only: the server neither stores, logs nor returns them. 409 LIMIT_REACHED when all 32 are taken. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { CreateSidePanelUserRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelUserCreateRequest
    sidePanelUserCreateRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CreateSidePanelUserRequest;

  try {
    const data = await api.createSidePanelUser(body);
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
| **sidePanelUserCreateRequest** | [SidePanelUserCreateRequest](SidePanelUserCreateRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |
| **idempotencyKey** | `string` | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelSettingsUpdateResponse**](SidePanelSettingsUpdateResponse.md)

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
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteSidePanelUser

> deleteSidePanelUser(sideId, userNo, xCorrelationId)

Delete a panel user

User 1, the owner, cannot be deleted (422). 404 USER_NOT_FOUND. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { DeleteSidePanelUserRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    userNo: 56,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies DeleteSidePanelUserRequest;

  try {
    const data = await api.deleteSidePanelUser(body);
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
| **userNo** | `number` |  | [Defaults to `undefined`] |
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
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelDevice

> SidePanelDeviceResponse getSidePanelDevice(sideId, xCorrelationId)

Armikom Panel: identity, connection, power, faults, arm state

The panel as the centre last saw it; no panel I/O, so it can be polled. The panel reports a change within seconds and everything every 5 minutes. 404 PANEL_DEVICE.NOT_SEEN when the panel has never connected.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { GetSidePanelDeviceRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelDeviceRequest;

  try {
    const data = await api.getSidePanelDevice(body);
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

[**SidePanelDeviceResponse**](SidePanelDeviceResponse.md)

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
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelDeviceSensors

> Array&lt;SidePanelDeviceSensorResponse&gt; getSidePanelDeviceSensors(sideId, xCorrelationId)

Paired sensors with battery, signal and state

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { GetSidePanelDeviceSensorsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelDeviceSensorsRequest;

  try {
    const data = await api.getSidePanelDeviceSensors(body);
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

[**Array&lt;SidePanelDeviceSensorResponse&gt;**](SidePanelDeviceSensorResponse.md)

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
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelEvents

> SidePanelEventsResponse getSidePanelEvents(sideId, beforeId, limit, xCorrelationId)

The panel\&#39;s event log, newest first

Includes the events that raise no signal at the centre. &#x60;limit&#x60; 1–200, default 50; page with &#x60;beforeId&#x60; &#x3D; &#x60;nextBeforeId&#x60;. Duress events are left out for dealers and mobile users: whoever holds the phone must not see them.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { GetSidePanelEventsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    beforeId: 789,
    // number (optional)
    limit: 56,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelEventsRequest;

  try {
    const data = await api.getSidePanelEvents(body);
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
| **beforeId** | `number` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelEventsResponse**](SidePanelEventsResponse.md)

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
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelPairing

> SidePanelPairingResponse getSidePanelPairing(sideId, xCorrelationId)

Is the panel looking for sensors, and which ones joined

Poll it every 2 seconds while pairing. No panel I/O.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { GetSidePanelPairingRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelPairingRequest;

  try {
    const data = await api.getSidePanelPairing(body);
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

[**SidePanelPairingResponse**](SidePanelPairingResponse.md)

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
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelSettings

> SidePanelSettingsResponse getSidePanelSettings(sideId, xCorrelationId)

Panel settings: timing, partitions, zones, sensors, users, network

As the panel last reported them. Codes, passwords and keys are never included, only whether they are set.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { GetSidePanelSettingsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelSettingsRequest;

  try {
    const data = await api.getSidePanelSettings(body);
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

[**SidePanelSettingsResponse**](SidePanelSettingsResponse.md)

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
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelTelemetry

> SidePanelTelemetryResponse getSidePanelTelemetry(sideId, limit, xCorrelationId)

Health reports of the panel, newest first

&#x60;limit&#x60; 1–500, default 50. Kept for 90 days.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { GetSidePanelTelemetryRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number (optional)
    limit: 56,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelTelemetryRequest;

  try {
    const data = await api.getSidePanelTelemetry(body);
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
| **limit** | `number` |  | [Optional] [Defaults to `undefined`] |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelTelemetryResponse**](SidePanelTelemetryResponse.md)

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
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## handOverSidePanel

> handOverSidePanel(sideId, xCorrelationId, idempotencyKey)

Hand the installation over to the customer

Afterwards a technician can change the panel only for the time the customer grants, and never its users. It cannot be taken back; only a factory reset on the panel starts a new installation. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { HandOverSidePanelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HandOverSidePanelRequest;

  try {
    const data = await api.handOverSidePanel(body);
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
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## refreshSidePanelDevice

> SidePanelDeviceResponse refreshSidePanelDevice(sideId, xCorrelationId, idempotencyKey)

Ask the panel for its state now

Same body as GET, read from the panel. 409 PANEL_OFFLINE when it is not connected, 504 PANEL_TIMEOUT when it does not answer.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { RefreshSidePanelDeviceRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies RefreshSidePanelDeviceRequest;

  try {
    const data = await api.refreshSidePanelDevice(body);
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

[**SidePanelDeviceResponse**](SidePanelDeviceResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## releaseSidePanel

> releaseSidePanel(sideId, xCorrelationId)

Take the panel off the subscriber and free it

Frees the panel in the device registry, so another centre or subscriber can claim it with the same label, then clears the subscriber\&#39;s serial number and panel module. The panel keeps its settings.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { ReleaseSidePanelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies ReleaseSidePanelRequest;

  try {
    const data = await api.releaseSidePanel(body);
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
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## removeSidePanelDeviceSensor

> removeSidePanelDeviceSensor(sideId, sensorNo, force, xCorrelationId)

Remove a sensor from the panel

&#x60;force&#x3D;true&#x60; removes it even when the sensor does not answer. 404 SENSOR_NOT_FOUND. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { RemoveSidePanelDeviceSensorRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    sensorNo: 56,
    // boolean (optional)
    force: true,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies RemoveSidePanelDeviceSensorRequest;

  try {
    const data = await api.removeSidePanelDeviceSensor(body);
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
| **sensorNo** | `number` |  | [Defaults to `undefined`] |
| **force** | `boolean` |  | [Optional] [Defaults to `undefined`] |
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
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## restartSidePanel

> restartSidePanel(sideId, xCorrelationId, idempotencyKey)

Restart the panel

An armed panel starts armed again. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { RestartSidePanelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies RestartSidePanelRequest;

  try {
    const data = await api.restartSidePanel(body);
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
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## sendSidePanelTestSignal

> sendSidePanelTestSignal(sideId, xCorrelationId, idempotencyKey)

Make the panel send a test signal to the centre

It arrives as a &#x60;testManual&#x60; event a moment later. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { SendSidePanelTestSignalRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies SendSidePanelTestSignalRequest;

  try {
    const data = await api.sendSidePanelTestSignal(body);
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
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## setSidePanelTechnicianAccess

> setSidePanelTechnicianAccess(sideId, sidePanelTechnicianAccessRequest, xCorrelationId)

Let a technician change the panel for a while (customer only)

&#x60;durationMinutes&#x60; 1–1440; 0 closes the access now. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { SetSidePanelTechnicianAccessRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelTechnicianAccessRequest
    sidePanelTechnicianAccessRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies SetSidePanelTechnicianAccessRequest;

  try {
    const data = await api.setSidePanelTechnicianAccess(body);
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
| **sidePanelTechnicianAccessRequest** | [SidePanelTechnicianAccessRequest](SidePanelTechnicianAccessRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | No Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## setSidePanelWalkTest

> setSidePanelWalkTest(sideId, sidePanelWalkTestRequest, xCorrelationId)

Start or end the walk test

Ends by itself after 30 minutes. Sensors that were triggered show &#x60;walkTestPassed&#x60;. 409 PANEL_ARMED while armed. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { SetSidePanelWalkTestRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelWalkTestRequest
    sidePanelWalkTestRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies SetSidePanelWalkTestRequest;

  try {
    const data = await api.setSidePanelWalkTest(body);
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
| **sidePanelWalkTestRequest** | [SidePanelWalkTestRequest](SidePanelWalkTestRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | No Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## silenceSidePanelSiren

> silenceSidePanelSiren(sideId, xCorrelationId, idempotencyKey)

Silence the siren without disarming

Refused with 409 REMOTE_MANAGEMENT_DISABLED when the centre switched remote management off. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { SilenceSidePanelSirenRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies SilenceSidePanelSirenRequest;

  try {
    const data = await api.silenceSidePanelSiren(body);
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
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## startSidePanelPairing

> SidePanelPairingResponse startSidePanelPairing(sideId, xCorrelationId, idempotencyKey, sidePanelPairingRequest)

Look for new sensors

Either &#x60;hardwareId&#x60; and &#x60;installCode&#x60; from the sensor\&#39;s label, and only that sensor may join; or &#x60;allowDefaultKey&#x60;, and any sensor nearby may. 409 PANEL_BUSY when pairing is already open. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { StartSidePanelPairingRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelPairingRequest (optional)
    sidePanelPairingRequest: ...,
  } satisfies StartSidePanelPairingRequest;

  try {
    const data = await api.startSidePanelPairing(body);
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
| **sidePanelPairingRequest** | [SidePanelPairingRequest](SidePanelPairingRequest.md) |  | [Optional] |

### Return type

[**SidePanelPairingResponse**](SidePanelPairingResponse.md)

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
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## stopSidePanelPairing

> stopSidePanelPairing(sideId, xCorrelationId)

Stop looking for sensors

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { StopSidePanelPairingRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies StopSidePanelPairingRequest;

  try {
    const data = await api.stopSidePanelPairing(body);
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
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## testSidePanelSiren

> testSidePanelSiren(sideId, xCorrelationId, idempotencyKey, sidePanelSirenTestRequest)

Sound the siren for a few seconds

1–10 seconds, default 3. Refused with 409 REMOTE_MANAGEMENT_DISABLED when remote management is off. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { TestSidePanelSirenRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelSirenTestRequest (optional)
    sidePanelSirenTestRequest: ...,
  } satisfies TestSidePanelSirenRequest;

  try {
    const data = await api.testSidePanelSiren(body);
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
| **sidePanelSirenTestRequest** | [SidePanelSirenTestRequest](SidePanelSirenTestRequest.md) |  | [Optional] |

### Return type

`void` (Empty response body)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | No Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  * Idempotency-Replayed - Set to \&quot;true\&quot; when the response is a replay of a previously completed request. <br>  |
| **403** | Forbidden |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateSidePanelDeviceSensor

> SidePanelSettingsUpdateResponse updateSidePanelDeviceSensor(sideId, sensorNo, sidePanelDeviceSensorUpdateRequest, xCorrelationId)

Rename a sensor, move it to a zone, enable or disable it

Fields left out keep their value. The customer may change &#x60;name&#x60; and &#x60;userNo&#x60;, a technician everything. 404 SENSOR_NOT_FOUND. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { UpdateSidePanelDeviceSensorRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    sensorNo: 56,
    // SidePanelDeviceSensorUpdateRequest
    sidePanelDeviceSensorUpdateRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies UpdateSidePanelDeviceSensorRequest;

  try {
    const data = await api.updateSidePanelDeviceSensor(body);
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
| **sensorNo** | `number` |  | [Defaults to `undefined`] |
| **sidePanelDeviceSensorUpdateRequest** | [SidePanelDeviceSensorUpdateRequest](SidePanelDeviceSensorUpdateRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelSettingsUpdateResponse**](SidePanelSettingsUpdateResponse.md)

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
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateSidePanelSettings

> SidePanelSettingsUpdateResponse updateSidePanelSettings(sideId, sidePanelSettingsUpdateRequest, xCorrelationId)

Change panel settings

Partial: a section or field left out keeps its value. All changes are applied, or none. Send the &#x60;revision&#x60; you edited as &#x60;baseRevision&#x60;; 409 SETTINGS_CONFLICT when somebody changed the settings since. The customer may change general, wifi, lte, localAccess, partition names, and zone names and chimes; a technician everything, but localAccess only until handover. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { UpdateSidePanelSettingsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelSettingsUpdateRequest
    sidePanelSettingsUpdateRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies UpdateSidePanelSettingsRequest;

  try {
    const data = await api.updateSidePanelSettings(body);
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
| **sidePanelSettingsUpdateRequest** | [SidePanelSettingsUpdateRequest](SidePanelSettingsUpdateRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelSettingsUpdateResponse**](SidePanelSettingsUpdateResponse.md)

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
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateSidePanelUser

> SidePanelSettingsUpdateResponse updateSidePanelUser(sideId, userNo, sidePanelUserUpdateRequest, xCorrelationId)

Change a panel user, or the user\&#39;s code

Fields left out keep their value; an empty &#x60;code&#x60; or &#x60;duressCode&#x60; removes it (without a code the duress code goes too). User 1 is the owner: always enabled, role owner. 404 USER_NOT_FOUND. Errors: 409 MODULE_NOT_SUPPORTED (not an Armikom Panel), 409 PANEL_OFFLINE, 504 PANEL_TIMEOUT (the outcome is unknown, read the state again), 403 NOT_PERMITTED, 423 TECHNICIAN_ACCESS_REQUIRED (handed over; the customer has not opened technician access), 409 PANEL_ARMED (not while armed), 422 INVALID_ARGUMENT; all prefixed PANEL_COMMAND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelDeviceApi,
} from '';
import type { UpdateSidePanelUserRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelDeviceApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    userNo: 56,
    // SidePanelUserUpdateRequest
    sidePanelUserUpdateRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies UpdateSidePanelUserRequest;

  try {
    const data = await api.updateSidePanelUser(body);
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
| **userNo** | `number` |  | [Defaults to `undefined`] |
| **sidePanelUserUpdateRequest** | [SidePanelUserUpdateRequest](SidePanelUserUpdateRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelSettingsUpdateResponse**](SidePanelSettingsUpdateResponse.md)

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
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

