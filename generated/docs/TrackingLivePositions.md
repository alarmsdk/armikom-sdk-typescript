
# TrackingLivePositions

Answer of `GET /v1/tracking/positions/live`, and the data of a `positions` event on `GET /v1/tracking/stream`.

## Properties

Name | Type
------------ | -------------
`items` | [Array&lt;TrackingLivePosition&gt;](TrackingLivePosition.md)
`serverTime` | Date
`nextSince` | Date
`truncated` | boolean
`partial` | boolean
`unreadSideIds` | Array&lt;string&gt;
`complete` | boolean

## Example

```typescript
import type { TrackingLivePositions } from ''

// TODO: Update the object below with actual values
const example = {
  "items": null,
  "serverTime": null,
  "nextSince": null,
  "truncated": null,
  "partial": null,
  "unreadSideIds": null,
  "complete": null,
} satisfies TrackingLivePositions

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingLivePositions
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


