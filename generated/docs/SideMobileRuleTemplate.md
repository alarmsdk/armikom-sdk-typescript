
# SideMobileRuleTemplate

A subscriber without any mobile rule gets every signal pushed; with rules, only the active ones\' categories. Adding therefore narrows a subscriber that had none, and removing never leaves one without rules: the last ones are made passive instead of deleted.

## Properties

Name | Type
------------ | -------------
`addCategoryIds` | Array&lt;string&gt;
`removeCategoryIds` | Array&lt;string&gt;

## Example

```typescript
import type { SideMobileRuleTemplate } from ''

// TODO: Update the object below with actual values
const example = {
  "addCategoryIds": null,
  "removeCategoryIds": null,
} satisfies SideMobileRuleTemplate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideMobileRuleTemplate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


