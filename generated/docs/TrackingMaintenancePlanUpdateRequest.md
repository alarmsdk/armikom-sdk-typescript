
# TrackingMaintenancePlanUpdateRequest

Body of `PUT /v1/tracking/maintenance-plans/{planId}`. Every field is replaced. Due by distance (Armikom.Api.Contracts.Tracking.TrackingMaintenancePlanUpdateRequest.IntervalM), by date (Armikom.Api.Contracts.Tracking.TrackingMaintenancePlanUpdateRequest.IntervalDays or Armikom.Api.Contracts.Tracking.TrackingMaintenancePlanUpdateRequest.DueDate), or by whichever comes first; at least one of the three is needed.

## Properties

Name | Type
------------ | -------------
`name` | string
`intervalM` | number
`intervalDays` | number
`dueDate` | string
`warnBeforeDays` | number
`warnBeforeM` | number
`lastServiceOdometerM` | number
`note` | string
`active` | boolean

## Example

```typescript
import type { TrackingMaintenancePlanUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "intervalM": null,
  "intervalDays": null,
  "dueDate": null,
  "warnBeforeDays": null,
  "warnBeforeM": null,
  "lastServiceOdometerM": null,
  "note": null,
  "active": null,
} satisfies TrackingMaintenancePlanUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMaintenancePlanUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


