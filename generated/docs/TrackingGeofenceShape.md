
# TrackingGeofenceShape

The shape of a zone. `circle` needs Armikom.Api.Contracts.Tracking.TrackingGeofenceShape.Center and Armikom.Api.Contracts.Tracking.TrackingGeofenceShape.RadiusM; `polygon` needs 3 to 500 Armikom.Api.Contracts.Tracking.TrackingGeofenceShape.Points; `corridor` needs 2 to 500 points and Armikom.Api.Contracts.Tracking.TrackingGeofenceShape.WidthM.

## Properties

Name | Type
------------ | -------------
`type` | string
`center` | [TrackingPoint](TrackingPoint.md)
`radiusM` | number
`widthM` | number
`points` | [Array&lt;TrackingPoint&gt;](TrackingPoint.md)

## Example

```typescript
import type { TrackingGeofenceShape } from ''

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "center": null,
  "radiusM": null,
  "widthM": null,
  "points": null,
} satisfies TrackingGeofenceShape

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingGeofenceShape
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


