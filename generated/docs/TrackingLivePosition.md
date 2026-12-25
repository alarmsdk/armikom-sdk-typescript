
# TrackingLivePosition

One vehicle on the live map.

## Properties

Name | Type
------------ | -------------
`assetId` | string
`sideId` | string
`name` | string
`plate` | string
`number` | number
`kind` | string
`location` | [TrackingLocation](TrackingLocation.md)
`motionState` | string
`ignition` | boolean
`online` | boolean
`driverName` | string
`serviceMode` | boolean
`sideStatus` | string
`updatedAt` | Date

## Example

```typescript
import type { TrackingLivePosition } from ''

// TODO: Update the object below with actual values
const example = {
  "assetId": null,
  "sideId": null,
  "name": null,
  "plate": null,
  "number": null,
  "kind": null,
  "location": null,
  "motionState": null,
  "ignition": null,
  "online": null,
  "driverName": null,
  "serviceMode": null,
  "sideStatus": null,
  "updatedAt": null,
} satisfies TrackingLivePosition

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingLivePosition
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


