
# TrackingDriverUpdateRequest

Body of `PUT /v1/tracking/drivers/{driverId}`. Every field is replaced.

## Properties

Name | Type
------------ | -------------
`name` | string
`phone` | string
`driverKey` | string
`note` | string
`active` | boolean

## Example

```typescript
import type { TrackingDriverUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "phone": null,
  "driverKey": null,
  "note": null,
  "active": null,
} satisfies TrackingDriverUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingDriverUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


