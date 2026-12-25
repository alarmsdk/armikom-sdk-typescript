
# TrackingAssetCheckedDeleteRequest

Body of `POST /v1/tracking/assets/{assetId}/delete`: remove a vehicle although a stop may be in effect, because somebody looked at it and its engine is not blocked. It sends nothing and does not mark the engine as released.

## Properties

Name | Type
------------ | -------------
`engineChecked` | boolean
`engineCheckedReason` | string

## Example

```typescript
import type { TrackingAssetCheckedDeleteRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "engineChecked": null,
  "engineCheckedReason": null,
} satisfies TrackingAssetCheckedDeleteRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAssetCheckedDeleteRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


