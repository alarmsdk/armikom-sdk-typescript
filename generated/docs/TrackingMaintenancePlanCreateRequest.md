
# TrackingMaintenancePlanCreateRequest

Body of `POST /v1/tracking/maintenance-plans`.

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
`assetId` | string

## Example

```typescript
import type { TrackingMaintenancePlanCreateRequest } from ''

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
  "assetId": null,
} satisfies TrackingMaintenancePlanCreateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMaintenancePlanCreateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


