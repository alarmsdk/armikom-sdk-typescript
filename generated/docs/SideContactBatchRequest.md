
# SideContactBatchRequest

Batch save of a subscriber\'s contacts (\"Haber Verilecekler\"). The order of Armikom.Api.Contracts.Sides.SideContactBatchRequest.Rows is the call order: `rowNo` becomes 1..n in that order; stored contacts not listed (and not deleted) keep their relative order after the listed ones.

## Properties

Name | Type
------------ | -------------
`rows` | [Array&lt;SideContactBatchRow&gt;](SideContactBatchRow.md)
`deletedIds` | Array&lt;string&gt;

## Example

```typescript
import type { SideContactBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "rows": null,
  "deletedIds": null,
} satisfies SideContactBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideContactBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


