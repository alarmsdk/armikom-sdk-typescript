
# SideMobileRuleRequest

Body of `POST` and `PUT /v1/sides/{sideId}/mobile-rules`. Full replacement on PUT.

## Properties

Name | Type
------------ | -------------
`alarmCategoryId` | string
`active` | boolean

## Example

```typescript
import type { SideMobileRuleRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "alarmCategoryId": null,
  "active": null,
} satisfies SideMobileRuleRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideMobileRuleRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


