
# TrackingMapAlarm

An open alarm at the coordinates stored for its subscriber.

## Properties

Name | Type
------------ | -------------
`alarmEventId` | string
`signalEventId` | string
`sideId` | string
`sideNo` | number
`sideName` | string
`eventDate` | Date
`signalName` | string
`priority` | number
`frontColor` | string
`backColor` | string
`isVehicle` | boolean
`assetId` | string
`trackingEventId` | string
`lat` | number
`lon` | number

## Example

```typescript
import type { TrackingMapAlarm } from ''

// TODO: Update the object below with actual values
const example = {
  "alarmEventId": null,
  "signalEventId": null,
  "sideId": null,
  "sideNo": null,
  "sideName": null,
  "eventDate": null,
  "signalName": null,
  "priority": null,
  "frontColor": null,
  "backColor": null,
  "isVehicle": null,
  "assetId": null,
  "trackingEventId": null,
  "lat": null,
  "lon": null,
} satisfies TrackingMapAlarm

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMapAlarm
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


