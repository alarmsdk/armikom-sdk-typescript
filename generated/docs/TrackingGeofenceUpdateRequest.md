
# TrackingGeofenceUpdateRequest

Body of `PUT /v1/tracking/geofences/{geofenceId}`. Every field is replaced.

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

## Example

```typescript
import type { TrackingGeofenceUpdateRequest } from ''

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
} satisfies TrackingGeofenceUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingGeofenceUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


