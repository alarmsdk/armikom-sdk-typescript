
# TrackingSignalLocation

Answer of `GET /v1/tracking/signal-events/{signalEventId}/location`: the vehicle behind an alarm and where it was.

## Properties

Name | Type
------------ | -------------
`signalEventId` | string
`asset` | [TrackingAssetRef](TrackingAssetRef.md)
`event` | [TrackingEvent](TrackingEvent.md)
`location` | [TrackingLocation](TrackingLocation.md)
`zone` | [TrackingNearestZone](TrackingNearestZone.md)
`unresolved` | boolean
`withheldFixTime` | Date

## Example

```typescript
import type { TrackingSignalLocation } from ''

// TODO: Update the object below with actual values
const example = {
  "signalEventId": null,
  "asset": null,
  "event": null,
  "location": null,
  "zone": null,
  "unresolved": null,
  "withheldFixTime": null,
} satisfies TrackingSignalLocation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingSignalLocation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


