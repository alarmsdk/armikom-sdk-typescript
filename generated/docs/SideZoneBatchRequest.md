
# SideZoneBatchRequest

Batch save of a subscriber\'s zones. Armikom.Api.Contracts.Sides.SideZoneBatchRequest.Rows may list only the changed and new rows; unlisted zones are left alone.

## Properties

Name | Type
------------ | -------------
`rows` | [Array&lt;SideZoneBatchRow&gt;](SideZoneBatchRow.md)
`deletedIds` | Array&lt;string&gt;

## Example

```typescript
import type { SideZoneBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "rows": null,
  "deletedIds": null,
} satisfies SideZoneBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideZoneBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


