
# SideNotifyRuleBatchResponse


## Properties

Name | Type
------------ | -------------
`requestedCount` | number
`changedCount` | number
`updatedCount` | number
`unchangedCount` | number
`channels` | [Array&lt;SideNotifyRuleChannelTotals&gt;](SideNotifyRuleChannelTotals.md)
`estimatedDailySms` | number
`estimatedDailyCalls` | number
`mobileNarrowedCount` | number
`mobileUnrestrictedCount` | number
`items` | [Array&lt;SideNotifyRuleBatchItem&gt;](SideNotifyRuleBatchItem.md)
`itemsTruncated` | boolean
`failedCount` | number
`failures` | [Array&lt;SideBatchUpdateFailure&gt;](SideBatchUpdateFailure.md)
`failuresTruncated` | boolean

## Example

```typescript
import type { SideNotifyRuleBatchResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "requestedCount": null,
  "changedCount": null,
  "updatedCount": null,
  "unchangedCount": null,
  "channels": null,
  "estimatedDailySms": null,
  "estimatedDailyCalls": null,
  "mobileNarrowedCount": null,
  "mobileUnrestrictedCount": null,
  "items": null,
  "itemsTruncated": null,
  "failedCount": null,
  "failures": null,
  "failuresTruncated": null,
} satisfies SideNotifyRuleBatchResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideNotifyRuleBatchResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


