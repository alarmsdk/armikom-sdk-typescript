
# TrackingTrackPoint


## Properties

Name | Type
------------ | -------------
`t` | Date
`lat` | number
`lon` | number
`speedKmh` | number
`course` | number
`ignition` | boolean
`gapBefore` | boolean

## Example

```typescript
import type { TrackingTrackPoint } from ''

// TODO: Update the object below with actual values
const example = {
  "t": null,
  "lat": null,
  "lon": null,
  "speedKmh": null,
  "course": null,
  "ignition": null,
  "gapBefore": null,
} satisfies TrackingTrackPoint

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingTrackPoint
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


