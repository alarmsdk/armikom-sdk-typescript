
# SideDeactivateBatchRequest

Bulk termination: makes the selected subscribers passive with one reason and one note.

## Properties

Name | Type
------------ | -------------
`sideIds` | Array&lt;string&gt;
`filter` | [SideBatchFilterRequest](SideBatchFilterRequest.md)
`expectedCount` | number
`activeCategoryId` | string
`note` | string

## Example

```typescript
import type { SideDeactivateBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "sideIds": null,
  "filter": null,
  "expectedCount": null,
  "activeCategoryId": null,
  "note": null,
} satisfies SideDeactivateBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideDeactivateBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


