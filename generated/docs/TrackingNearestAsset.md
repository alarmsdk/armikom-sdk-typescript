
# TrackingNearestAsset

An own patrol or service vehicle and its way to the target.

## Properties

Name | Type
------------ | -------------
`asset` | [TrackingAssetRef](TrackingAssetRef.md)
`location` | [TrackingLocation](TrackingLocation.md)
`distanceM` | number
`durationS` | number
`method` | string
`motionState` | string
`driverName` | string

## Example

```typescript
import type { TrackingNearestAsset } from ''

// TODO: Update the object below with actual values
const example = {
  "asset": null,
  "location": null,
  "distanceM": null,
  "durationS": null,
  "method": null,
  "motionState": null,
  "driverName": null,
} satisfies TrackingNearestAsset

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingNearestAsset
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


