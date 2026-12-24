
# SideInvoiceItem


## Properties

Name | Type
------------ | -------------
`id` | string
`sideAgreementId` | string
`date` | Date
`amount` | number
`paid` | boolean
`agreementStartDate` | Date
`agreementEndDate` | Date
`agreementAmount` | number

## Example

```typescript
import type { SideInvoiceItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "sideAgreementId": null,
  "date": null,
  "amount": null,
  "paid": null,
  "agreementStartDate": null,
  "agreementEndDate": null,
  "agreementAmount": null,
} satisfies SideInvoiceItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideInvoiceItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


