
# TrackingDriverCreateRequest

Body of `POST /v1/tracking/drivers`.

## Properties

Name | Type
------------ | -------------
`name` | string
`phone` | string
`driverKey` | string
`note` | string
`active` | boolean
`sideId` | string

## Example

```typescript
import type { TrackingDriverCreateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "phone": null,
  "driverKey": null,
  "note": null,
  "active": null,
  "sideId": null,
} satisfies TrackingDriverCreateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingDriverCreateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


