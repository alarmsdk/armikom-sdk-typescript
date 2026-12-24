
# TrackingCommandRequest

Body of `POST /v1/tracking/assets/{assetId}/commands`. Needs an `Idempotency-Key` header. A command is sent once and never repeated by the server.

## Properties

Name | Type
------------ | -------------
`kind` | string
`confirm` | boolean
`reason` | string

## Example

```typescript
import type { TrackingCommandRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "kind": null,
  "confirm": null,
  "reason": null,
} satisfies TrackingCommandRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingCommandRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


