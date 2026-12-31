
# SideDeactivateBatchResponse

The same shape for the preview (what would happen) and the call itself (what happened).

## Properties

Name | Type
------------ | -------------
`requestedCount` | number
`changedCount` | number
`sidesWithOpenAlarms` | number
`items` | [Array&lt;SideDeactivateBatchItem&gt;](SideDeactivateBatchItem.md)
`itemsTruncated` | boolean
`failedCount` | number
`failures` | [Array&lt;SideBatchUpdateFailure&gt;](SideBatchUpdateFailure.md)
`failuresTruncated` | boolean
`mail` | [SideStatusMailSummary](SideStatusMailSummary.md)

## Example

```typescript
import type { SideDeactivateBatchResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "requestedCount": null,
  "changedCount": null,
  "sidesWithOpenAlarms": null,
  "items": null,
  "itemsTruncated": null,
  "failedCount": null,
  "failures": null,
  "failuresTruncated": null,
  "mail": null,
} satisfies SideDeactivateBatchResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideDeactivateBatchResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


