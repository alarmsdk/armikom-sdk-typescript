
# TrackingTrack

The route of one vehicle.

## Properties

Name | Type
------------ | -------------
`assetId` | string
`from` | Date
`to` | Date
`points` | [Array&lt;TrackingTrackPoint&gt;](TrackingTrackPoint.md)
`totalPoints` | number
`simplified` | boolean
`matched` | boolean

## Example

```typescript
import type { TrackingTrack } from ''

// TODO: Update the object below with actual values
const example = {
  "assetId": null,
  "from": null,
  "to": null,
  "points": null,
  "totalPoints": null,
  "simplified": null,
  "matched": null,
} satisfies TrackingTrack

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingTrack
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


