
# TrackingAppUserRequest

Body of `PUT /v1/tracking/sides/{sideId}/app-users/{userId}`.

## Properties

Name | Type
------------ | -------------
`canView` | boolean
`canCommand` | boolean

## Example

```typescript
import type { TrackingAppUserRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "canView": null,
  "canCommand": null,
} satisfies TrackingAppUserRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAppUserRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


