
# TrackingSpeedReportRow


## Properties

Name | Type
------------ | -------------
`assetId` | string
`assetName` | string
`plate` | string
`sideId` | string
`sideName` | string
`eventId` | string
`startedAt` | Date
`endedAt` | Date
`durationS` | number
`maxSpeedKmh` | number
`limitKmh` | number
`driverId` | string
`driverName` | string
`location` | [TrackingPoint](TrackingPoint.md)
`address` | string

## Example

```typescript
import type { TrackingSpeedReportRow } from ''

// TODO: Update the object below with actual values
const example = {
  "assetId": null,
  "assetName": null,
  "plate": null,
  "sideId": null,
  "sideName": null,
  "eventId": null,
  "startedAt": null,
  "endedAt": null,
  "durationS": null,
  "maxSpeedKmh": null,
  "limitKmh": null,
  "driverId": null,
  "driverName": null,
  "location": null,
  "address": null,
} satisfies TrackingSpeedReportRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingSpeedReportRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


