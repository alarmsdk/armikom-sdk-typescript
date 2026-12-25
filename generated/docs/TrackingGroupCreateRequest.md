
# TrackingGroupCreateRequest

Body of `POST /v1/tracking/groups`.

## Properties

Name | Type
------------ | -------------
`name` | string
`color` | string
`memberIds` | Array&lt;string&gt;
`sideId` | string
`type` | string

## Example

```typescript
import type { TrackingGroupCreateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "color": null,
  "memberIds": null,
  "sideId": null,
  "type": null,
} satisfies TrackingGroupCreateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingGroupCreateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


