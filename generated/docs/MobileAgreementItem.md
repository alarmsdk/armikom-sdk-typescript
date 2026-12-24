
# MobileAgreementItem

D112: a monitoring-centre agreement as the signed-in mobile user sees it (`/v1/mobile/agreements`). Same fields as Api.Customer\'s `AgreementDto`.

## Properties

Name | Type
------------ | -------------
`id` | string
`title` | string
`content` | string
`url` | string
`isMandatory` | boolean
`version` | number
`monitoringCenterName` | string
`status` | string
`answeredAt` | Date

## Example

```typescript
import type { MobileAgreementItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "title": null,
  "content": null,
  "url": null,
  "isMandatory": null,
  "version": null,
  "monitoringCenterName": null,
  "status": null,
  "answeredAt": null,
} satisfies MobileAgreementItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MobileAgreementItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


