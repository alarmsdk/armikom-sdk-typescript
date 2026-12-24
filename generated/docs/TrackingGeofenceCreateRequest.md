
# TrackingGeofenceCreateRequest

Body of `POST /v1/tracking/geofences`.

## Properties

Name | Type
------------ | -------------
`name` | string
`color` | string
`shape` | [TrackingGeofenceShape](TrackingGeofenceShape.md)
`active` | boolean
`onEnter` | boolean
`onExit` | boolean
`assetIds` | Array&lt;string&gt;
`assetGroupIds` | Array&lt;string&gt;
`schedule` | [TrackingSchedule](TrackingSchedule.md)
`sideId` | string

## Example

```typescript
import type { TrackingGeofenceCreateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "color": null,
  "shape": null,
  "active": null,
  "onEnter": null,
  "onExit": null,
  "assetIds": null,
  "assetGroupIds": null,
  "schedule": null,
  "sideId": null,
} satisfies TrackingGeofenceCreateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingGeofenceCreateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


