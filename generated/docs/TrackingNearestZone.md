
# TrackingNearestZone

The zone a vehicle is in, or the one closest to it.

## Properties

Name | Type
------------ | -------------
`geofenceId` | string
`name` | string
`inside` | boolean
`distanceM` | number

## Example

```typescript
import type { TrackingNearestZone } from ''

// TODO: Update the object below with actual values
const example = {
  "geofenceId": null,
  "name": null,
  "inside": null,
  "distanceM": null,
} satisfies TrackingNearestZone

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingNearestZone
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


