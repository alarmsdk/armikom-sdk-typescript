
# TrackingAssetRef

The vehicle an event is about.

## Properties

Name | Type
------------ | -------------
`id` | string
`sideId` | string
`monitoringCenterId` | string
`sideNo` | number
`sideName` | string
`sideStatus` | string
`kind` | string
`number` | number
`name` | string
`plate` | string

## Example

```typescript
import type { TrackingAssetRef } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "sideId": null,
  "monitoringCenterId": null,
  "sideNo": null,
  "sideName": null,
  "sideStatus": null,
  "kind": null,
  "number": null,
  "name": null,
  "plate": null,
} satisfies TrackingAssetRef

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAssetRef
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


