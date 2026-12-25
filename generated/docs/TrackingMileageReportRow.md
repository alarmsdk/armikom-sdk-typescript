
# TrackingMileageReportRow


## Properties

Name | Type
------------ | -------------
`assetId` | string
`assetName` | string
`plate` | string
`sideId` | string
`sideName` | string
`date` | string
`distanceM` | number
`tripCount` | number
`drivingS` | number
`idleS` | number
`maxSpeedKmh` | number

## Example

```typescript
import type { TrackingMileageReportRow } from ''

// TODO: Update the object below with actual values
const example = {
  "assetId": null,
  "assetName": null,
  "plate": null,
  "sideId": null,
  "sideName": null,
  "date": null,
  "distanceM": null,
  "tripCount": null,
  "drivingS": null,
  "idleS": null,
  "maxSpeedKmh": null,
} satisfies TrackingMileageReportRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMileageReportRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


