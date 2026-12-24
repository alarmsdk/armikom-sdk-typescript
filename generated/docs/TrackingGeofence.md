
# TrackingGeofence

A zone somebody drew. Its shape is not the location of a vehicle.

## Properties

Name | Type
------------ | -------------
`id` | string
`sideId` | string
`name` | string
`color` | string
`shape` | [TrackingGeofenceShape](TrackingGeofenceShape.md)
`active` | boolean
`onEnter` | boolean
`onExit` | boolean
`assetIds` | Array&lt;string&gt;
`assetGroupIds` | Array&lt;string&gt;
`schedule` | [TrackingSchedule](TrackingSchedule.md)
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { TrackingGeofence } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "sideId": null,
  "name": null,
  "color": null,
  "shape": null,
  "active": null,
  "onEnter": null,
  "onExit": null,
  "assetIds": null,
  "assetGroupIds": null,
  "schedule": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies TrackingGeofence

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingGeofence
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


