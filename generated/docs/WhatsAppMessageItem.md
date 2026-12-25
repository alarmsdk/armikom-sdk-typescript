
# WhatsAppMessageItem


## Properties

Name | Type
------------ | -------------
`id` | string
`direction` | string
`type` | string
`text` | string
`status` | string
`errorCode` | string
`operatorName` | string
`sentAt` | Date

## Example

```typescript
import type { WhatsAppMessageItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "direction": null,
  "type": null,
  "text": null,
  "status": null,
  "errorCode": null,
  "operatorName": null,
  "sentAt": null,
} satisfies WhatsAppMessageItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhatsAppMessageItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


