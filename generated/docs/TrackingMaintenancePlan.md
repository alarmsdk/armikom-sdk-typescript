
# TrackingMaintenancePlan


## Properties

Name | Type
------------ | -------------
`id` | string
`assetId` | string
`assetName` | string
`plate` | string
`name` | string
`intervalM` | number
`warnBeforeM` | number
`lastServiceOdometerM` | number
`lastServiceAt` | Date
`note` | string
`active` | boolean
`status` | string
`currentOdometerM` | number
`dueAtOdometerM` | number
`remainingM` | number
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { TrackingMaintenancePlan } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "assetId": null,
  "assetName": null,
  "plate": null,
  "name": null,
  "intervalM": null,
  "warnBeforeM": null,
  "lastServiceOdometerM": null,
  "lastServiceAt": null,
  "note": null,
  "active": null,
  "status": null,
  "currentOdometerM": null,
  "dueAtOdometerM": null,
  "remainingM": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies TrackingMaintenancePlan

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMaintenancePlan
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


