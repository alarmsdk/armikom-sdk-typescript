
# TrackingGeofenceImportRequest

Body of `POST /v1/tracking/geofences/import`.

## Properties

Name | Type
------------ | -------------
`sideId` | string
`format` | string
`content` | string
`dryRun` | boolean
`skipInvalid` | boolean
`corridorWidthM` | number
`circleRadiusM` | number

## Example

```typescript
import type { TrackingGeofenceImportRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "sideId": null,
  "format": null,
  "content": null,
  "dryRun": null,
  "skipInvalid": null,
  "corridorWidthM": null,
  "circleRadiusM": null,
} satisfies TrackingGeofenceImportRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingGeofenceImportRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


