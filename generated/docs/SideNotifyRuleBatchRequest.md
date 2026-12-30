
# SideNotifyRuleBatchRequest

A template of notification rules applied to many subscribers at once (D132): per channel, which alarm categories are added and which are removed. A channel left out, and a category in none of a channel\'s lists, stay as they are.

## Properties

Name | Type
------------ | -------------
`sideIds` | Array&lt;string&gt;
`filter` | [SideBatchFilterRequest](SideBatchFilterRequest.md)
`expectedCount` | number
`sms` | [SideSmsRuleTemplate](SideSmsRuleTemplate.md)
`email` | [SideEmailRuleTemplate](SideEmailRuleTemplate.md)
`mobile` | [SideMobileRuleTemplate](SideMobileRuleTemplate.md)
`ivr` | [SideIvrRuleTemplate](SideIvrRuleTemplate.md)

## Example

```typescript
import type { SideNotifyRuleBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "sideIds": null,
  "filter": null,
  "expectedCount": null,
  "sms": null,
  "email": null,
  "mobile": null,
  "ivr": null,
} satisfies SideNotifyRuleBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideNotifyRuleBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


