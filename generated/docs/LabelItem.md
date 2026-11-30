
# LabelItem

A label an operator can put on a record (a subscriber today) to mark it — `vip`, `no-night-sms`. Signal rules test labels through the record\'s `tags` fact: `side.tags contains \"vip\"`.

## Properties

Name | Type
------------ | -------------
`id` | string
`global` | boolean
`entityKind` | string
`key` | string
`name` | string
`description` | string
`usageCount` | number
`createdAt` | Date

## Example

```typescript
import type { LabelItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "global": null,
  "entityKind": null,
  "key": null,
  "name": null,
  "description": null,
  "usageCount": null,
  "createdAt": null,
} satisfies LabelItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as LabelItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


