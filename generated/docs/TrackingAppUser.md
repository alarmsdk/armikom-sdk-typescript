
# TrackingAppUser

An app user linked to a subscriber, and what they may do with its vehicles. Being linked is not enough: a shop\'s employee may have the alarm app of the same subscriber.

## Properties

Name | Type
------------ | -------------
`userId` | string
`name` | string
`phone` | string
`active` | boolean
`canView` | boolean
`canCommand` | boolean
`updatedAt` | Date
`updatedBy` | [TrackingActor](TrackingActor.md)

## Example

```typescript
import type { TrackingAppUser } from ''

// TODO: Update the object below with actual values
const example = {
  "userId": null,
  "name": null,
  "phone": null,
  "active": null,
  "canView": null,
  "canCommand": null,
  "updatedAt": null,
  "updatedBy": null,
} satisfies TrackingAppUser

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAppUser
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


