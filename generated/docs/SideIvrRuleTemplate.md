
# SideIvrRuleTemplate


## Properties

Name | Type
------------ | -------------
`addCategoryIds` | Array&lt;string&gt;
`stopCategoryIds` | Array&lt;string&gt;
`removeCategoryIds` | Array&lt;string&gt;
`callType` | number
`startTime` | string
`endTime` | string
`overwriteExisting` | boolean

## Example

```typescript
import type { SideIvrRuleTemplate } from ''

// TODO: Update the object below with actual values
const example = {
  "addCategoryIds": null,
  "stopCategoryIds": null,
  "removeCategoryIds": null,
  "callType": null,
  "startTime": null,
  "endTime": null,
  "overwriteExisting": null,
} satisfies SideIvrRuleTemplate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideIvrRuleTemplate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


