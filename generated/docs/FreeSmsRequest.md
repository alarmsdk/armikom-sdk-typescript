
# FreeSmsRequest

Free SMS: one text to a pasted list of phone numbers that belong to no subscriber, sent from the account the operator picked out of `GET /v1/sms/senders`.

## Properties

Name | Type
------------ | -------------
`text` | string
`phones` | Array&lt;string&gt;
`smsSettingId` | string
`monitoringCenterId` | string

## Example

```typescript
import type { FreeSmsRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "text": null,
  "phones": null,
  "smsSettingId": null,
  "monitoringCenterId": null,
} satisfies FreeSmsRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FreeSmsRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


