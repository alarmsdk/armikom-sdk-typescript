
# TrackingTrip


## Properties

Name | Type
------------ | -------------
`id` | string
`assetId` | string
`startedAt` | Date
`endedAt` | Date
`ongoing` | boolean
`distanceM` | number
`distanceSource` | string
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

## Example

```typescript
import type { TrackingTrip } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "assetId": null,
  "startedAt": null,
  "endedAt": null,
  "ongoing": null,
  "distanceM": null,
  "distanceSource": null,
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
} satisfies TrackingTrip

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingTrip
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


