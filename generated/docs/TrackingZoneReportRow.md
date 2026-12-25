
# TrackingZoneReportRow

A visit to a zone. The visit itself is a location, so the whole report follows the location rule.

## Properties

Name | Type
------------ | -------------
`assetId` | string
`assetName` | string
`plate` | string
`sideId` | string
`sideName` | string
`geofenceId` | string
`geofenceName` | string
`enteredAt` | Date
`leftAt` | Date
`durationS` | number

## Example

```typescript
import type { TrackingZoneReportRow } from ''

// TODO: Update the object below with actual values
const example = {
  "assetId": null,
  "assetName": null,
  "plate": null,
  "sideId": null,
  "sideName": null,
  "geofenceId": null,
  "geofenceName": null,
  "enteredAt": null,
  "leftAt": null,
  "durationS": null,
} satisfies TrackingZoneReportRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingZoneReportRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


