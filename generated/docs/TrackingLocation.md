
# TrackingLocation

Where a vehicle was at a moment.

## Properties

Name | Type
------------ | -------------
`lat` | number
`lon` | number
`altitudeM` | number
`course` | number
`speedKmh` | number
`fixTime` | Date
`ageSeconds` | number
`stale` | boolean
`address` | string

## Example

```typescript
import type { TrackingLocation } from ''

// TODO: Update the object below with actual values
const example = {
  "lat": null,
  "lon": null,
  "altitudeM": null,
  "course": null,
  "speedKmh": null,
  "fixTime": null,
  "ageSeconds": null,
  "stale": null,
  "address": null,
} satisfies TrackingLocation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingLocation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


