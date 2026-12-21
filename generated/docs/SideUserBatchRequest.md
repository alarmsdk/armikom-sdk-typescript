
# SideUserBatchRequest

Batch save of a subscriber\'s users (key holders). Armikom.Api.Contracts.Sides.SideUserBatchRequest.Rows may list only the changed and new rows; unlisted users are left alone.

## Properties

Name | Type
------------ | -------------
`rows` | [Array&lt;SideUserBatchRow&gt;](SideUserBatchRow.md)
`deletedIds` | Array&lt;string&gt;

## Example

```typescript
import type { SideUserBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "rows": null,
  "deletedIds": null,
} satisfies SideUserBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideUserBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


