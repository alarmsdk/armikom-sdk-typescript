
# TrackingLocationView

Somebody looked at a vehicle\'s location.

## Properties

Name | Type
------------ | -------------
`id` | string
`actor` | [TrackingActor](TrackingActor.md)
`assetId` | string
`assetName` | string
`plate` | string
`sideId` | string
`sideName` | string
`reason` | string
`alarmId` | string
`operation` | string
`rangeFrom` | Date
`rangeTo` | Date
`firstViewedAt` | Date
`lastViewedAt` | Date

## Example

```typescript
import type { TrackingLocationView } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "actor": null,
  "assetId": null,
  "assetName": null,
  "plate": null,
  "sideId": null,
  "sideName": null,
  "reason": null,
  "alarmId": null,
  "operation": null,
  "rangeFrom": null,
  "rangeTo": null,
  "firstViewedAt": null,
  "lastViewedAt": null,
} satisfies TrackingLocationView

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingLocationView
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


