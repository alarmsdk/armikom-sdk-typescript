
# WhatsAppAccountResponse

A monitoring centre\'s WhatsApp connection. The access token and App Secret are never returned.

## Properties

Name | Type
------------ | -------------
`monitoringCenterId` | string
`phoneNumberId` | string
`wabaId` | string
`hasAccessToken` | boolean
`hasAppSecret` | boolean
`webhookUrl` | string
`verifyToken` | string
`displayPhoneNumber` | string
`verifiedName` | string
`isRegistered` | boolean
`guideSteps` | Array&lt;string&gt;
`checkedAt` | Date
`webhookVerifiedAt` | Date
`firstInboundAt` | Date
`canStoreCredentials` | boolean

## Example

```typescript
import type { WhatsAppAccountResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "monitoringCenterId": null,
  "phoneNumberId": null,
  "wabaId": null,
  "hasAccessToken": null,
  "hasAppSecret": null,
  "webhookUrl": null,
  "verifyToken": null,
  "displayPhoneNumber": null,
  "verifiedName": null,
  "isRegistered": null,
  "guideSteps": null,
  "checkedAt": null,
  "webhookVerifiedAt": null,
  "firstInboundAt": null,
  "canStoreCredentials": null,
} satisfies WhatsAppAccountResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhatsAppAccountResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


