
# TrackingDriver


## Properties

Name | Type
------------ | -------------
`id` | string
`sideId` | string
`name` | string
`phone` | string
`driverKey` | string
`note` | string
`active` | boolean
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { TrackingDriver } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "sideId": null,
  "name": null,
  "phone": null,
  "driverKey": null,
  "note": null,
  "active": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies TrackingDriver

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingDriver
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


