
# TrackingMaintenanceCompleteRequest

Body of `POST /v1/tracking/maintenance-plans/{planId}/complete`: the service was done.

## Properties

Name | Type
------------ | -------------
`odometerM` | number
`at` | Date

## Example

```typescript
import type { TrackingMaintenanceCompleteRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "odometerM": null,
  "at": null,
} satisfies TrackingMaintenanceCompleteRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMaintenanceCompleteRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


