
# SideEndDateBatchRequest

Bulk change of the subscription end date (`Side.EndDate`) of selected subscribers.

## Properties

Name | Type
------------ | -------------
`sideIds` | Array&lt;string&gt;
`filter` | [SideBatchFilterRequest](SideBatchFilterRequest.md)
`expectedCount` | number
`mode` | string
`date` | Date
`months` | number
`years` | number

## Example

```typescript
import type { SideEndDateBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "sideIds": null,
  "filter": null,
  "expectedCount": null,
  "mode": null,
  "date": null,
  "months": null,
  "years": null,
} satisfies SideEndDateBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideEndDateBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


