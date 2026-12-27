
# CreateSideServiceRequest

The notify fields switch off the messages of the service itself. The ASS signal is raised in any case, and when it has an alarm category the SMS and e-mail rules the subscriber has for that category still send. `sideEffects` reports them as `sms:alarm-rule:n` and `email:alarm-rule:sent:n`.

## Properties

Name | Type
------------ | -------------
`serviceTypeId` | string
`serviceCompanyId` | string
`servicePersonId` | string
`requestedById` | string
`priority` | string
`plannedDate` | Date
`estimatedDurationMinutes` | number
`statement` | string
`notifySubscriberSms` | boolean
`notifyDealerEmail` | boolean
`notifyDealerSms` | boolean
`notifyServicePersonSms` | boolean

## Example

```typescript
import type { CreateSideServiceRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "serviceTypeId": null,
  "serviceCompanyId": null,
  "servicePersonId": null,
  "requestedById": null,
  "priority": null,
  "plannedDate": null,
  "estimatedDurationMinutes": null,
  "statement": null,
  "notifySubscriberSms": null,
  "notifyDealerEmail": null,
  "notifyDealerSms": null,
  "notifyServicePersonSms": null,
} satisfies CreateSideServiceRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateSideServiceRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


