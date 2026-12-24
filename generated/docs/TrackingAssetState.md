
# TrackingAssetState

What a vehicle is doing. Never where. A dealer sees the state of the device only (contact, power, battery, reception, satellites); everything about driving, and whether the engine is blocked, is null.

## Properties

Name | Type
------------ | -------------
`motionState` | string
`online` | boolean
`lastFixTime` | Date
`lastFixAgeSeconds` | number
`lastContactAt` | Date
`ignition` | boolean
`speedKmh` | number
`odometerM` | number
`powerV` | number
`powerCut` | boolean
`batteryV` | number
`batteryPct` | number
`fuelL` | number
`fuelPct` | number
`rssi` | number
`satellites` | number
`engineBlocked` | boolean
`currentTripStartedAt` | Date
`stoppedSince` | Date

## Example

```typescript
import type { TrackingAssetState } from ''

// TODO: Update the object below with actual values
const example = {
  "motionState": null,
  "online": null,
  "lastFixTime": null,
  "lastFixAgeSeconds": null,
  "lastContactAt": null,
  "ignition": null,
  "speedKmh": null,
  "odometerM": null,
  "powerV": null,
  "powerCut": null,
  "batteryV": null,
  "batteryPct": null,
  "fuelL": null,
  "fuelPct": null,
  "rssi": null,
  "satellites": null,
  "engineBlocked": null,
  "currentTripStartedAt": null,
  "stoppedSince": null,
} satisfies TrackingAssetState

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAssetState
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


