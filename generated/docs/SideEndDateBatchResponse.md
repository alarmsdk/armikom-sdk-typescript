
# SideEndDateBatchResponse


## Properties

Name | Type
------------ | -------------
`requestedCount` | number
`changedCount` | number
`updatedCount` | number
`unchangedCount` | number
`items` | [Array&lt;SideEndDateBatchItem&gt;](SideEndDateBatchItem.md)
`itemsTruncated` | boolean
`failures` | [Array&lt;SideBatchUpdateFailure&gt;](SideBatchUpdateFailure.md)
`failuresTruncated` | boolean

## Example

```typescript
import type { SideEndDateBatchResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "requestedCount": null,
  "changedCount": null,
  "updatedCount": null,
  "unchangedCount": null,
  "items": null,
  "itemsTruncated": null,
  "failures": null,
  "failuresTruncated": null,
} satisfies SideEndDateBatchResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideEndDateBatchResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


