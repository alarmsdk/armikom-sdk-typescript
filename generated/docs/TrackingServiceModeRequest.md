
# TrackingServiceModeRequest

Body of `PUT /v1/tracking/assets/{assetId}/service-mode`. While it is on, no event of the vehicle reaches the alarm list, <b>not even a panic</b>: say so before the user confirms.

## Properties

Name | Type
------------ | -------------
`until` | Date
`reason` | string

## Example

```typescript
import type { TrackingServiceModeRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "until": null,
  "reason": null,
} satisfies TrackingServiceModeRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingServiceModeRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


