
# SidePanelTelemetryItemResponse

One health report. Counters grow for the life of the panel; compare two reports for a rate. Null = not measured.

## Properties

Name | Type
------------ | -------------
`at` | Date
`uptimeSeconds` | number
`bootCount` | number
`lastResetReason` | string
`brownoutResets` | number
`crashResets` | number
`supplyMillivolts` | number
`batteryMillivolts` | number
`batteryMilliamps` | number
`chargeStage` | string
`chargeCycles` | number
`estimatedCapacityMah` | number
`processorTemperature` | number
`chargerTemperature` | number
`mainsLossCount` | number
`mainsLossSeconds` | number
`wifiSignalDbm` | number
`wifiDisconnects` | number
`lteSignalDbm` | number
`lteQualityDb` | number
`lteDeregistrations` | number
`lteRestarts` | number
`radioNoiseDbm` | number
`radioChannel` | number
`radioRestarts` | number
`alarmDelivery` | [SidePanelLatencyResponse](SidePanelLatencyResponse.md)
`freeMemoryBytes` | number
`eventLogUsedPercent` | number
`storageErrors` | number

## Example

```typescript
import type { SidePanelTelemetryItemResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "at": null,
  "uptimeSeconds": null,
  "bootCount": null,
  "lastResetReason": null,
  "brownoutResets": null,
  "crashResets": null,
  "supplyMillivolts": null,
  "batteryMillivolts": null,
  "batteryMilliamps": null,
  "chargeStage": null,
  "chargeCycles": null,
  "estimatedCapacityMah": null,
  "processorTemperature": null,
  "chargerTemperature": null,
  "mainsLossCount": null,
  "mainsLossSeconds": null,
  "wifiSignalDbm": null,
  "wifiDisconnects": null,
  "lteSignalDbm": null,
  "lteQualityDb": null,
  "lteDeregistrations": null,
  "lteRestarts": null,
  "radioNoiseDbm": null,
  "radioChannel": null,
  "radioRestarts": null,
  "alarmDelivery": null,
  "freeMemoryBytes": null,
  "eventLogUsedPercent": null,
  "storageErrors": null,
} satisfies SidePanelTelemetryItemResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelTelemetryItemResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


