
# TrackingAddressSearchRequest

Body of `POST /v1/tracking/map/search`. A body and not a query, because proxies write URLs into their logs; nothing in it is logged.

## Properties

Name | Type
------------ | -------------
`q` | string
`near` | [TrackingPoint](TrackingPoint.md)
`limit` | number

## Example

```typescript
import type { TrackingAddressSearchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "q": null,
  "near": null,
  "limit": null,
} satisfies TrackingAddressSearchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAddressSearchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


