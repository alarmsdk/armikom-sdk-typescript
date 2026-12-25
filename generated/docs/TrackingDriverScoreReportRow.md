
# TrackingDriverScoreReportRow

One driver, or one vehicle when the driver is not known.

## Properties

Name | Type
------------ | -------------
`driverId` | string
`driverName` | string
`assetId` | string
`assetName` | string
`plate` | string
`sideId` | string
`sideName` | string
`distanceM` | number
`harshAccel` | number
`harshBrake` | number
`harshCorner` | number
`overspeed` | number
`score` | number

## Example

```typescript
import type { TrackingDriverScoreReportRow } from ''

// TODO: Update the object below with actual values
const example = {
  "driverId": null,
  "driverName": null,
  "assetId": null,
  "assetName": null,
  "plate": null,
  "sideId": null,
  "sideName": null,
  "distanceM": null,
  "harshAccel": null,
  "harshBrake": null,
  "harshCorner": null,
  "overspeed": null,
  "score": null,
} satisfies TrackingDriverScoreReportRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingDriverScoreReportRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


