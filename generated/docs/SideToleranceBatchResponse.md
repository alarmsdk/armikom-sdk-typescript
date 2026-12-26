
# SideToleranceBatchResponse


## Properties

Name | Type
------------ | -------------
`requestedCount` | number
`changedCount` | number
`changedDayCount` | number
`updatedCount` | number
`unchangedCount` | number
`skipped` | [SideToleranceBatchSkips](SideToleranceBatchSkips.md)
`items` | [Array&lt;SideToleranceBatchItem&gt;](SideToleranceBatchItem.md)
`itemsTruncated` | boolean
`failedCount` | number
`failures` | [Array&lt;SideBatchUpdateFailure&gt;](SideBatchUpdateFailure.md)
`failuresTruncated` | boolean

## Example

```typescript
import type { SideToleranceBatchResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "requestedCount": null,
  "changedCount": null,
  "changedDayCount": null,
  "updatedCount": null,
  "unchangedCount": null,
  "skipped": null,
  "items": null,
  "itemsTruncated": null,
  "failedCount": null,
  "failures": null,
  "failuresTruncated": null,
} satisfies SideToleranceBatchResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideToleranceBatchResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


