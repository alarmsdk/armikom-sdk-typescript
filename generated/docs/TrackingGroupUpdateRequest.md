
# TrackingGroupUpdateRequest

Body of `PUT /v1/tracking/groups/{groupId}`. Every field is replaced.

## Properties

Name | Type
------------ | -------------
`name` | string
`color` | string
`memberIds` | Array&lt;string&gt;

## Example

```typescript
import type { TrackingGroupUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "color": null,
  "memberIds": null,
} satisfies TrackingGroupUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingGroupUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


