
# SideSmsRuleBatchRequest

A template of SMS rules applied to many subscribers at once (D131): some alarm categories are added for the chosen recipients, others are removed. Categories in neither list stay as they are.

## Properties

Name | Type
------------ | -------------
`sideIds` | Array&lt;string&gt;
`filter` | [SideBatchFilterRequest](SideBatchFilterRequest.md)
`expectedCount` | number
`addCategoryIds` | Array&lt;string&gt;
`removeCategoryIds` | Array&lt;string&gt;
`recipients` | string

## Example

```typescript
import type { SideSmsRuleBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "sideIds": null,
  "filter": null,
  "expectedCount": null,
  "addCategoryIds": null,
  "removeCategoryIds": null,
  "recipients": null,
} satisfies SideSmsRuleBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideSmsRuleBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


