
# TrackingAsset

A vehicle, person or other tracked asset with its state. It carries no coordinates, for nobody: those come from `GET /v1/tracking/positions/live` under the location rule.

## Properties

Name | Type
------------ | -------------
`id` | string
`side` | [TrackingAssetSide](TrackingAssetSide.md)
`kind` | string
`number` | number
`name` | string
`plate` | string
`make` | string
`model` | string
`year` | number
`color` | string
`note` | string
`device` | [TrackingAssetDevice](TrackingAssetDevice.md)
`driver` | [TrackingDriverRef](TrackingDriverRef.md)
`state` | [TrackingAssetState](TrackingAssetState.md)
`trackingEnabled` | boolean
`speedLimitKmh` | number
`fuelTankL` | number
`patrol` | boolean
`groupIds` | Array&lt;string&gt;
`engineStop` | [TrackingEngineStopCapability](TrackingEngineStopCapability.md)
`serviceMode` | [TrackingServiceMode](TrackingServiceMode.md)
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { TrackingAsset } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "side": null,
  "kind": null,
  "number": null,
  "name": null,
  "plate": null,
  "make": null,
  "model": null,
  "year": null,
  "color": null,
  "note": null,
  "device": null,
  "driver": null,
  "state": null,
  "trackingEnabled": null,
  "speedLimitKmh": null,
  "fuelTankL": null,
  "patrol": null,
  "groupIds": null,
  "engineStop": null,
  "serviceMode": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies TrackingAsset

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAsset
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


