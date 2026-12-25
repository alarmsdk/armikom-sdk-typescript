
# TrackingNearestRequest

Body of `POST /v1/tracking/nearest`: an open alarm, or a point. Not logged; the view is.

## Properties

Name | Type
------------ | -------------
`alarmEventId` | string
`lat` | number
`lon` | number
`limit` | number

## Example

```typescript
import type { TrackingNearestRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "alarmEventId": null,
  "lat": null,
  "lon": null,
  "limit": null,
} satisfies TrackingNearestRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingNearestRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


