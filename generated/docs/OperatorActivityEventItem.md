
# OperatorActivityEventItem


## Properties

Name | Type
------------ | -------------
`id` | string
`occurredAt` | Date
`eventType` | string
`category` | string
`sideId` | string
`sideNo` | number
`sideName` | string
`signalName` | string
`target` | string
`durationSeconds` | number
`count` | number
`impersonatedBy` | string

## Example

```typescript
import type { OperatorActivityEventItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "occurredAt": null,
  "eventType": null,
  "category": null,
  "sideId": null,
  "sideNo": null,
  "sideName": null,
  "signalName": null,
  "target": null,
  "durationSeconds": null,
  "count": null,
  "impersonatedBy": null,
} satisfies OperatorActivityEventItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OperatorActivityEventItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


