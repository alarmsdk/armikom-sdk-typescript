
# CompleteSideServiceRequest

Who is told that the service is completed. Without a body everybody is. The notify fields switch off the messages of the service itself. The ASF signal is raised in any case, and when it has an alarm category the SMS and e-mail rules the subscriber has for that category still send. `sideEffects` reports them as `sms:alarm-rule:n` and `email:alarm-rule:sent:n`.

## Properties

Name | Type
------------ | -------------
`notifySubscriberSms` | boolean
`notifyDealerSms` | boolean
`notifyDealerEmail` | boolean

## Example

```typescript
import type { CompleteSideServiceRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "notifySubscriberSms": null,
  "notifyDealerSms": null,
  "notifyDealerEmail": null,
} satisfies CompleteSideServiceRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CompleteSideServiceRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


