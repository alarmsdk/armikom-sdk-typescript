
# SmsSenderItem

An SMS account a free SMS can be sent from: an SMS profile (the accounts dealers are assigned) or a monitoring centre\'s own SMS settings. Credentials are never part of it.

## Properties

Name | Type
------------ | -------------
`smsSettingId` | string
`monitoringCenterId` | string
`monitoringCenterName` | string
`name` | string
`originator` | string

## Example

```typescript
import type { SmsSenderItem } from ''

// TODO: Update the object below with actual values
const example = {
  "smsSettingId": null,
  "monitoringCenterId": null,
  "monitoringCenterName": null,
  "name": null,
  "originator": null,
} satisfies SmsSenderItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SmsSenderItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


