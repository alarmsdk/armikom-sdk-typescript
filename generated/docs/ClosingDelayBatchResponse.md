
# ClosingDelayBatchResponse

The same shape for the preview and the call itself.

## Properties

Name | Type
------------ | -------------
`requestedCount` | number
`changedCount` | number
`closedCount` | number
`replacedCount` | number
`items` | [Array&lt;ClosingDelayBatchItem&gt;](ClosingDelayBatchItem.md)
`itemsTruncated` | boolean
`failedCount` | number
`skippedClosedCount` | number
`failures` | [Array&lt;SideBatchUpdateFailure&gt;](SideBatchUpdateFailure.md)
`failuresTruncated` | boolean

## Example

```typescript
import type { ClosingDelayBatchResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "requestedCount": null,
  "changedCount": null,
  "closedCount": null,
  "replacedCount": null,
  "items": null,
  "itemsTruncated": null,
  "failedCount": null,
  "skippedClosedCount": null,
  "failures": null,
  "failuresTruncated": null,
} satisfies ClosingDelayBatchResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClosingDelayBatchResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


