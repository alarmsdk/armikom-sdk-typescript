
# WhatsAppConversationItem


## Properties

Name | Type
------------ | -------------
`id` | string
`monitoringCenterId` | string
`phone` | string
`profileName` | string
`sideId` | string
`sideNo` | number
`sideName` | string
`lastMessageAt` | Date
`lastPreview` | string
`lastDirection` | string
`unreadCount` | number
`windowClosesAt` | Date

## Example

```typescript
import type { WhatsAppConversationItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "monitoringCenterId": null,
  "phone": null,
  "profileName": null,
  "sideId": null,
  "sideNo": null,
  "sideName": null,
  "lastMessageAt": null,
  "lastPreview": null,
  "lastDirection": null,
  "unreadCount": null,
  "windowClosesAt": null,
} satisfies WhatsAppConversationItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhatsAppConversationItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


