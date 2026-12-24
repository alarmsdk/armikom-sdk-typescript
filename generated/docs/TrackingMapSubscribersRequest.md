
# TrackingMapSubscribersRequest

Body of `POST /v1/tracking/map/subscribers`. The box is not logged.

## Properties

Name | Type
------------ | -------------
`bbox` | [TrackingBoundingBox](TrackingBoundingBox.md)
`limit` | number

## Example

```typescript
import type { TrackingMapSubscribersRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "bbox": null,
  "limit": null,
} satisfies TrackingMapSubscribersRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMapSubscribersRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


