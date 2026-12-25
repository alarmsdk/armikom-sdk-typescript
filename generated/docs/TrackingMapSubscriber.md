
# TrackingMapSubscriber

A subscriber at the coordinates stored for it.

## Properties

Name | Type
------------ | -------------
`sideId` | string
`sideNo` | number
`name` | string
`active` | boolean
`lat` | number
`lon` | number

## Example

```typescript
import type { TrackingMapSubscriber } from ''

// TODO: Update the object below with actual values
const example = {
  "sideId": null,
  "sideNo": null,
  "name": null,
  "active": null,
  "lat": null,
  "lon": null,
} satisfies TrackingMapSubscriber

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMapSubscriber
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


