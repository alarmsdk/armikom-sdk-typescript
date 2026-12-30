
# SideSmsRuleBatchResponse


## Properties

Name | Type
------------ | -------------
`requestedCount` | number
`changedCount` | number
`updatedCount` | number
`unchangedCount` | number
`addedRuleCount` | number
`removedRuleCount` | number
`existingRuleCount` | number
`noRecipientCount` | number
`estimatedDailySms` | number
`items` | [Array&lt;SideSmsRuleBatchItem&gt;](SideSmsRuleBatchItem.md)
`itemsTruncated` | boolean
`failedCount` | number
`failures` | [Array&lt;SideBatchUpdateFailure&gt;](SideBatchUpdateFailure.md)
`failuresTruncated` | boolean

## Example

```typescript
import type { SideSmsRuleBatchResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "requestedCount": null,
  "changedCount": null,
  "updatedCount": null,
  "unchangedCount": null,
  "addedRuleCount": null,
  "removedRuleCount": null,
  "existingRuleCount": null,
  "noRecipientCount": null,
  "estimatedDailySms": null,
  "items": null,
  "itemsTruncated": null,
  "failedCount": null,
  "failures": null,
  "failuresTruncated": null,
} satisfies SideSmsRuleBatchResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideSmsRuleBatchResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


