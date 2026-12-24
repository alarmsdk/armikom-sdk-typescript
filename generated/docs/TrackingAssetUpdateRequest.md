
# TrackingAssetUpdateRequest

Body of `PUT /v1/tracking/assets/{assetId}`. Every field is replaced; a missing optional field is cleared.

## Properties

Name | Type
------------ | -------------
`kind` | string
`number` | number
`name` | string
`plate` | string
`make` | string
`model` | string
`year` | number
`color` | string
`note` | string
`deviceId` | string
`speedLimitKmh` | number
`fuelTankL` | number
`engineChecked` | boolean
`engineCheckedReason` | string
`engineStopEnabled` | boolean
`patrol` | boolean
`odometerM` | number

## Example

```typescript
import type { TrackingAssetUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "kind": null,
  "number": null,
  "name": null,
  "plate": null,
  "make": null,
  "model": null,
  "year": null,
  "color": null,
  "note": null,
  "deviceId": null,
  "speedLimitKmh": null,
  "fuelTankL": null,
  "engineChecked": null,
  "engineCheckedReason": null,
  "engineStopEnabled": null,
  "patrol": null,
  "odometerM": null,
} satisfies TrackingAssetUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAssetUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


