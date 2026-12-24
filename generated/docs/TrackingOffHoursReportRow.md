
# TrackingOffHoursReportRow


## Properties

Name | Type
------------ | -------------
`assetId` | string
`assetName` | string
`plate` | string
`sideId` | string
`sideName` | string
`tripId` | string
`startedAt` | Date
`endedAt` | Date
`distanceM` | number
`durationS` | number
`idleS` | number
`maxSpeedKmh` | number
`avgSpeedKmh` | number
`fuelUsedL` | number
`driverId` | string
`driverName` | string
`startLocation` | [TrackingPoint](TrackingPoint.md)
`endLocation` | [TrackingPoint](TrackingPoint.md)
`startAddress` | string
`endAddress` | string
`offHoursS` | number

## Example

```typescript
import type { TrackingOffHoursReportRow } from ''

// TODO: Update the object below with actual values
const example = {
  "assetId": null,
  "assetName": null,
  "plate": null,
  "sideId": null,
  "sideName": null,
  "tripId": null,
  "startedAt": null,
  "endedAt": null,
  "distanceM": null,
  "durationS": null,
  "idleS": null,
  "maxSpeedKmh": null,
  "avgSpeedKmh": null,
  "fuelUsedL": null,
  "driverId": null,
  "driverName": null,
  "startLocation": null,
  "endLocation": null,
  "startAddress": null,
  "endAddress": null,
  "offHoursS": null,
} satisfies TrackingOffHoursReportRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingOffHoursReportRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


