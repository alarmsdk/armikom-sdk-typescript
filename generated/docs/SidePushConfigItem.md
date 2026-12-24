
# SidePushConfigItem

A push notification rule: the alarm category whose signals reach the subscriber\'s app.

## Properties

Name | Type
------------ | -------------
`id` | string
`alarmCategoryId` | string
`alarmCategoryName` | string
`active` | boolean

## Example

```typescript
import type { SidePushConfigItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "alarmCategoryId": null,
  "alarmCategoryName": null,
  "active": null,
} satisfies SidePushConfigItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePushConfigItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


