# SubscriberPanelApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**armSidePanel**](SubscriberPanelApi.md#armsidepanel) | **POST** /v1/sides/{sideId}/panel/arm | Arm (away) the subscriber\&#39;s panel |
| [**disarmSidePanel**](SubscriberPanelApi.md#disarmsidepanel) | **POST** /v1/sides/{sideId}/panel/disarm | Disarm the subscriber\&#39;s panel |
| [**getSidePanelCapabilities**](SubscriberPanelApi.md#getsidepanelcapabilities) | **GET** /v1/sides/{sideId}/panel/capabilities | What the subscriber\&#39;s panel supports |
| [**getSidePanelOutputs**](SubscriberPanelApi.md#getsidepaneloutputs) | **GET** /v1/sides/{sideId}/panel/outputs | Outputs (relays) of the subscriber\&#39;s panel |
| [**getSidePanelSensors**](SubscriberPanelApi.md#getsidepanelsensors) | **GET** /v1/sides/{sideId}/panel/sensors | Wireless sensors paired with the panel, with the panel\&#39;s sensor capabilities |
| [**getSidePanelStatus**](SubscriberPanelApi.md#getsidepanelstatus) | **GET** /v1/sides/{sideId}/panel/status | Arm state of the subscriber\&#39;s panel |
| [**getSidePanelZones**](SubscriberPanelApi.md#getsidepanelzones) | **GET** /v1/sides/{sideId}/panel/zones | Zones of the subscriber\&#39;s panel |
| [**setSidePanelOutputName**](SubscriberPanelApi.md#setsidepaneloutputname) | **PUT** /v1/sides/{sideId}/panel/outputs/{outputNo}/name | Rename an output on the panel |
| [**setSidePanelOutputState**](SubscriberPanelApi.md#setsidepaneloutputstate) | **PUT** /v1/sides/{sideId}/panel/outputs/{outputNo}/state | Switch an output on or off |
| [**setSidePanelSensorEnabled**](SubscriberPanelApi.md#setsidepanelsensorenabled) | **PUT** /v1/sides/{sideId}/panel/sensors/{position}/enabled | Enable or disable a wireless sensor |
| [**setSidePanelSensorName**](SubscriberPanelApi.md#setsidepanelsensorname) | **PUT** /v1/sides/{sideId}/panel/sensors/{position}/name | Rename a wireless sensor |
| [**setSidePanelZoneBypass**](SubscriberPanelApi.md#setsidepanelzonebypass) | **PUT** /v1/sides/{sideId}/panel/zones/{zoneNo}/bypass | Bypass a zone or put it back to normal |
| [**setSidePanelZoneName**](SubscriberPanelApi.md#setsidepanelzonename) | **PUT** /v1/sides/{sideId}/panel/zones/{zoneNo}/name | Rename a zone |
| [**stayArmSidePanel**](SubscriberPanelApi.md#stayarmsidepanel) | **POST** /v1/sides/{sideId}/panel/stay-arm | Stay (home) arm the subscriber\&#39;s panel |



## armSidePanel

> SidePanelCommandResult armSidePanel(sideId, xCorrelationId, idempotencyKey, sidePanelCommandBody)

Arm (away) the subscriber\&#39;s panel

Sends the command to the panel right away. Body optional: {password} for Prosec panels. Refused with 409 PANEL_COMMAND.REMOTE_MANAGEMENT_DISABLED when the centre switched remote management off, 409 PANEL_COMMAND.OPERATION_NOT_SUPPORTED when the protocol lacks it (e.g. Stemax stay-arm), 409 PANEL_COMMAND.PANEL_REJECTED (gatewayCode &#x3D; the protocol\&#39;s code) when the panel refused, 503 PANEL_COMMAND.GATEWAY_UNAVAILABLE / NOT_CONFIGURED when it cannot be reached. An Armikom Panel also answers 409 NOT_READY (params.openZones &#x3D; [{zoneNo, name}]; send force to arm anyway), 409 PANEL_OFFLINE, 409 PANEL_BUSY, 423 TECHNICIAN_ACCESS_REQUIRED (a dealer after handover) and 504 PANEL_TIMEOUT (outcome unknown). Operators also get 409 ALREADY_ARMED / ALREADY_DISARMED / STATE_UNKNOWN on toggle protocols; mobile users get ALREADY_ARMED / ALREADY_DISARMED on Prosec when the live state is known. EBS and ProsecModule send a pulse that flips the panel whatever route is called: the response\&#39;s sentCommand is then \&#39;toggle\&#39; (otherwise the command actually sent), command echoes the route. Replaces Api.Customer POST /api/Gprs/send.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { ArmSidePanelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelCommandBody (optional)
    sidePanelCommandBody: ...,
  } satisfies ArmSidePanelRequest;

  try {
    const data = await api.armSidePanel(body);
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
| **sidePanelCommandBody** | [SidePanelCommandBody](SidePanelCommandBody.md) |  | [Optional] |

### Return type

[**SidePanelCommandResult**](SidePanelCommandResult.md)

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
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## disarmSidePanel

> SidePanelCommandResult disarmSidePanel(sideId, xCorrelationId, idempotencyKey, sidePanelCommandBody)

Disarm the subscriber\&#39;s panel

Sends the command to the panel right away. Body optional: {password} for Prosec panels. Refused with 409 PANEL_COMMAND.REMOTE_MANAGEMENT_DISABLED when the centre switched remote management off, 409 PANEL_COMMAND.OPERATION_NOT_SUPPORTED when the protocol lacks it (e.g. Stemax stay-arm), 409 PANEL_COMMAND.PANEL_REJECTED (gatewayCode &#x3D; the protocol\&#39;s code) when the panel refused, 503 PANEL_COMMAND.GATEWAY_UNAVAILABLE / NOT_CONFIGURED when it cannot be reached. An Armikom Panel also answers 409 NOT_READY (params.openZones &#x3D; [{zoneNo, name}]; send force to arm anyway), 409 PANEL_OFFLINE, 409 PANEL_BUSY, 423 TECHNICIAN_ACCESS_REQUIRED (a dealer after handover) and 504 PANEL_TIMEOUT (outcome unknown). Operators also get 409 ALREADY_ARMED / ALREADY_DISARMED / STATE_UNKNOWN on toggle protocols; mobile users get ALREADY_ARMED / ALREADY_DISARMED on Prosec when the live state is known. EBS and ProsecModule send a pulse that flips the panel whatever route is called: the response\&#39;s sentCommand is then \&#39;toggle\&#39; (otherwise the command actually sent), command echoes the route. Replaces Api.Customer POST /api/Gprs/send.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { DisarmSidePanelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelCommandBody (optional)
    sidePanelCommandBody: ...,
  } satisfies DisarmSidePanelRequest;

  try {
    const data = await api.disarmSidePanel(body);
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
| **sidePanelCommandBody** | [SidePanelCommandBody](SidePanelCommandBody.md) |  | [Optional] |

### Return type

[**SidePanelCommandResult**](SidePanelCommandResult.md)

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
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelCapabilities

> SidePanelCapabilitiesResponse getSidePanelCapabilities(sideId, xCorrelationId)

What the subscriber\&#39;s panel supports

Protocol (EBS, Prosec, Meian, …) and the operations the server can perform on this subscriber\&#39;s panel. No panel I/O. &#x60;available&#x60; is false when the protocol is not configured on the server or the panel serial is missing; &#x60;remoteManagementEnabled&#x60; false means arm/disarm, zone bypass and outputs are refused. &#x60;outputsPartitionRestricted&#x60; true: a mobile user of a partitioned subscriber, outputs are hidden and refused.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { GetSidePanelCapabilitiesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelCapabilitiesRequest;

  try {
    const data = await api.getSidePanelCapabilities(body);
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

[**SidePanelCapabilitiesResponse**](SidePanelCapabilitiesResponse.md)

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


## getSidePanelOutputs

> Array&lt;SidePanelOutputResponse&gt; getSidePanelOutputs(sideId, xCorrelationId)

Outputs (relays) of the subscriber\&#39;s panel

403 PANEL_COMMAND.OUTPUTS_PARTITION_RESTRICTED for a mobile user of a partitioned subscriber (PartNo &gt; 1, or a panel shared with another partition): outputs belong to the whole panel, not to one partition.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { GetSidePanelOutputsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelOutputsRequest;

  try {
    const data = await api.getSidePanelOutputs(body);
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

[**Array&lt;SidePanelOutputResponse&gt;**](SidePanelOutputResponse.md)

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


## getSidePanelSensors

> SidePanelSensorsResponse getSidePanelSensors(sideId, xCorrelationId)

Wireless sensors paired with the panel, with the panel\&#39;s sensor capabilities

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { GetSidePanelSensorsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelSensorsRequest;

  try {
    const data = await api.getSidePanelSensors(body);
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

[**SidePanelSensorsResponse**](SidePanelSensorsResponse.md)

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
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelStatus

> SidePanelStatusResponse getSidePanelStatus(sideId, xCorrelationId)

Arm state of the subscriber\&#39;s panel

Read live from the panel when the protocol can (source&#x3D;panel; a determinate answer is stored on the subscriber), otherwise the centre\&#39;s last known state (source&#x3D;database). A failed live read falls back to the stored state. Replaces Api.Customer GET /api/Sides/{id}/alarm-status.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { GetSidePanelStatusRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelStatusRequest;

  try {
    const data = await api.getSidePanelStatus(body);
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

[**SidePanelStatusResponse**](SidePanelStatusResponse.md)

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
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSidePanelZones

> SidePanelZonesResponse getSidePanelZones(sideId, xCorrelationId)

Zones of the subscriber\&#39;s panel

Live from the panel when the protocol reads zones (source&#x3D;panel, with bypass state), otherwise the zones recorded for the subscriber (source&#x3D;database, bypassed&#x3D;null). canBypass needs the protocol and the model\&#39;s ZONE_MANAGEMENT attribute. hasZoneType / hasDetectorType / hasState say whether zones can carry zoneType, detectorType and state (null per zone when this panel does not report it); recorded zones only carry zoneTypeCode (the subscriber\&#39;s zone type number).

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { GetSidePanelZonesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies GetSidePanelZonesRequest;

  try {
    const data = await api.getSidePanelZones(body);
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

[**SidePanelZonesResponse**](SidePanelZonesResponse.md)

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
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## setSidePanelOutputName

> SidePanelOutputResponse setSidePanelOutputName(sideId, outputNo, sidePanelNameRequest, xCorrelationId)

Rename an output on the panel

Body {name} (max 64 characters). Only when capabilities.canRenameOutput; otherwise 409 OPERATION_NOT_SUPPORTED. The name is written to the panel, not stored by the server. Allowed even when remote management is off, like zone and sensor renames. 403 PANEL_COMMAND.OUTPUTS_PARTITION_RESTRICTED for a mobile user of a partitioned subscriber, as for the other output endpoints.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { SetSidePanelOutputNameRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    outputNo: 56,
    // SidePanelNameRequest
    sidePanelNameRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies SetSidePanelOutputNameRequest;

  try {
    const data = await api.setSidePanelOutputName(body);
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
| **outputNo** | `number` |  | [Defaults to `undefined`] |
| **sidePanelNameRequest** | [SidePanelNameRequest](SidePanelNameRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelOutputResponse**](SidePanelOutputResponse.md)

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
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## setSidePanelOutputState

> SidePanelOutputResponse setSidePanelOutputState(sideId, outputNo, sidePanelOutputStateRequest, xCorrelationId)

Switch an output on or off

Body {on}. Refused with 409 when remote management is off, and with 403 PANEL_COMMAND.OUTPUTS_PARTITION_RESTRICTED for a mobile user of a partitioned subscriber.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { SetSidePanelOutputStateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    outputNo: 56,
    // SidePanelOutputStateRequest
    sidePanelOutputStateRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies SetSidePanelOutputStateRequest;

  try {
    const data = await api.setSidePanelOutputState(body);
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
| **outputNo** | `number` |  | [Defaults to `undefined`] |
| **sidePanelOutputStateRequest** | [SidePanelOutputStateRequest](SidePanelOutputStateRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelOutputResponse**](SidePanelOutputResponse.md)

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
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## setSidePanelSensorEnabled

> SidePanelSensorResponse setSidePanelSensorEnabled(sideId, position, sidePanelSensorEnabledRequest, xCorrelationId)

Enable or disable a wireless sensor

Body {enabled, subId?}. Only when the sensor list reports canToggleEnabled.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { SetSidePanelSensorEnabledRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    position: 56,
    // SidePanelSensorEnabledRequest
    sidePanelSensorEnabledRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies SetSidePanelSensorEnabledRequest;

  try {
    const data = await api.setSidePanelSensorEnabled(body);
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
| **position** | `number` |  | [Defaults to `undefined`] |
| **sidePanelSensorEnabledRequest** | [SidePanelSensorEnabledRequest](SidePanelSensorEnabledRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelSensorResponse**](SidePanelSensorResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## setSidePanelSensorName

> SidePanelSensorResponse setSidePanelSensorName(sideId, position, sidePanelSensorNameRequest, xCorrelationId)

Rename a wireless sensor

Body {name, subId?}. position is the 0-based slot from the list; subId wins when both match.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { SetSidePanelSensorNameRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    position: 56,
    // SidePanelSensorNameRequest
    sidePanelSensorNameRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies SetSidePanelSensorNameRequest;

  try {
    const data = await api.setSidePanelSensorName(body);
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
| **position** | `number` |  | [Defaults to `undefined`] |
| **sidePanelSensorNameRequest** | [SidePanelSensorNameRequest](SidePanelSensorNameRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelSensorResponse**](SidePanelSensorResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## setSidePanelZoneBypass

> SidePanelZoneResponse setSidePanelZoneBypass(sideId, zoneNo, sidePanelZoneBypassRequest, xCorrelationId)

Bypass a zone or put it back to normal

Body {bypassed}. Refused with 409 when remote management is off or the panel cannot bypass; 404 ZONE_NOT_FOUND for a zone outside the subscriber\&#39;s partition on a shared panel.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { SetSidePanelZoneBypassRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    zoneNo: 56,
    // SidePanelZoneBypassRequest
    sidePanelZoneBypassRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies SetSidePanelZoneBypassRequest;

  try {
    const data = await api.setSidePanelZoneBypass(body);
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
| **zoneNo** | `number` |  | [Defaults to `undefined`] |
| **sidePanelZoneBypassRequest** | [SidePanelZoneBypassRequest](SidePanelZoneBypassRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelZoneResponse**](SidePanelZoneResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## setSidePanelZoneName

> SidePanelZoneResponse setSidePanelZoneName(sideId, zoneNo, sidePanelNameRequest, xCorrelationId)

Rename a zone

Renames on the panel when it lists zones live, otherwise the recorded zone (max 100 characters). Allowed even when remote management is off, as before. On a panel shared by partitions, a zone outside the subscriber\&#39;s partition is 404 ZONE_NOT_FOUND.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { SetSidePanelZoneNameRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // number
    zoneNo: 56,
    // SidePanelNameRequest
    sidePanelNameRequest: ...,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
  } satisfies SetSidePanelZoneNameRequest;

  try {
    const data = await api.setSidePanelZoneName(body);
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
| **zoneNo** | `number` |  | [Defaults to `undefined`] |
| **sidePanelNameRequest** | [SidePanelNameRequest](SidePanelNameRequest.md) |  | |
| **xCorrelationId** | `string` | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. | [Optional] [Defaults to `undefined`] |

### Return type

[**SidePanelZoneResponse**](SidePanelZoneResponse.md)

### Authorization

[Bearer](../README.md#Bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **404** | Not Found |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **409** | Conflict |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **422** | Unprocessable Content |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **403** | Authenticated but missing the required scope |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## stayArmSidePanel

> SidePanelCommandResult stayArmSidePanel(sideId, xCorrelationId, idempotencyKey, sidePanelCommandBody)

Stay (home) arm the subscriber\&#39;s panel

Sends the command to the panel right away. Body optional: {password} for Prosec panels. Refused with 409 PANEL_COMMAND.REMOTE_MANAGEMENT_DISABLED when the centre switched remote management off, 409 PANEL_COMMAND.OPERATION_NOT_SUPPORTED when the protocol lacks it (e.g. Stemax stay-arm), 409 PANEL_COMMAND.PANEL_REJECTED (gatewayCode &#x3D; the protocol\&#39;s code) when the panel refused, 503 PANEL_COMMAND.GATEWAY_UNAVAILABLE / NOT_CONFIGURED when it cannot be reached. An Armikom Panel also answers 409 NOT_READY (params.openZones &#x3D; [{zoneNo, name}]; send force to arm anyway), 409 PANEL_OFFLINE, 409 PANEL_BUSY, 423 TECHNICIAN_ACCESS_REQUIRED (a dealer after handover) and 504 PANEL_TIMEOUT (outcome unknown). Operators also get 409 ALREADY_ARMED / ALREADY_DISARMED / STATE_UNKNOWN on toggle protocols; mobile users get ALREADY_ARMED / ALREADY_DISARMED on Prosec when the live state is known. EBS and ProsecModule send a pulse that flips the panel whatever route is called: the response\&#39;s sentCommand is then \&#39;toggle\&#39; (otherwise the command actually sent), command echoes the route. Replaces Api.Customer POST /api/Gprs/send.

### Example

```ts
import {
  Configuration,
  SubscriberPanelApi,
} from '';
import type { StayArmSidePanelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: Bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SubscriberPanelApi(config);

  const body = {
    // string
    sideId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Optional correlation identifier for distributed tracing. If omitted, the server generates one. Echoed back in the response. (optional)
    xCorrelationId: xCorrelationId_example,
    // string | UUID idempotency key. When present, the server guarantees at-most-once execution for the same key+endpoint within 24 hours. (optional)
    idempotencyKey: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SidePanelCommandBody (optional)
    sidePanelCommandBody: ...,
  } satisfies StayArmSidePanelRequest;

  try {
    const data = await api.stayArmSidePanel(body);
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
| **sidePanelCommandBody** | [SidePanelCommandBody](SidePanelCommandBody.md) |  | [Optional] |

### Return type

[**SidePanelCommandResult**](SidePanelCommandResult.md)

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
| **423** | Locked |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **503** | Service Unavailable |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **504** | Gateway Timeout |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |
| **401** | Missing or invalid access token |  * X-Correlation-Id - The correlation identifier for this request (echoed or generated). <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

