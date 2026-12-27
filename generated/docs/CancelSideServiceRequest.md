
# CancelSideServiceRequest

The notify field switches off the message of the service itself. The ASF signal is raised in any case, and when it has an alarm category the SMS and e-mail rules the subscriber has for that category still send. `sideEffects` reports them as `sms:alarm-rule:n` and `email:alarm-rule:sent:n`.

## Properties

Name | Type
------------ | -------------
`cancelReason` | string
`notifySubscriberSms` | boolean

## Example

```typescript
import type { CancelSideServiceRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "cancelReason": null,
  "notifySubscriberSms": null,
} satisfies CancelSideServiceRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CancelSideServiceRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


