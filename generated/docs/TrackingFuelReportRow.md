
# TrackingFuelReportRow

Consumption of a vehicle that sends fuel data.

## Properties

Name | Type
------------ | -------------
`assetId` | string
`assetName` | string
`plate` | string
`sideId` | string
`sideName` | string
`distanceM` | number
`consumedL` | number
`litresPer100Km` | number
`refillCount` | number
`refillL` | number
`dropCount` | number
`dropL` | number

## Example

```typescript
import type { TrackingFuelReportRow } from ''

// TODO: Update the object below with actual values
const example = {
  "assetId": null,
  "assetName": null,
  "plate": null,
  "sideId": null,
  "sideName": null,
  "distanceM": null,
  "consumedL": null,
  "litresPer100Km": null,
  "refillCount": null,
  "refillL": null,
  "dropCount": null,
  "dropL": null,
} satisfies TrackingFuelReportRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingFuelReportRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


