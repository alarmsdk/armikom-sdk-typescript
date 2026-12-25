
# TrackingEvent

Something that happened to a vehicle.

## Properties

Name | Type
------------ | -------------
`id` | string
`assetId` | string
`sideId` | string
`kind` | string
`code` | string
`occurredAt` | Date
`receivedAt` | Date
`endedAt` | Date
`signalStatus` | string
`notSentReason` | string
`sentAt` | Date
`late` | boolean
`clockWrong` | boolean
`test` | boolean
`assetName` | string
`plate` | string
`number` | number
`speedKmh` | number
`limitKmh` | number
`geofenceId` | string
`geofenceName` | string
`maintenancePlanId` | string
`maintenancePlanName` | string
`driverId` | string
`driverName` | string
`commandId` | string
`fuelDropL` | number
`location` | [TrackingLocation](TrackingLocation.md)

## Example

```typescript
import type { TrackingEvent } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "assetId": null,
  "sideId": null,
  "kind": null,
  "code": null,
  "occurredAt": null,
  "receivedAt": null,
  "endedAt": null,
  "signalStatus": null,
  "notSentReason": null,
  "sentAt": null,
  "late": null,
  "clockWrong": null,
  "test": null,
  "assetName": null,
  "plate": null,
  "number": null,
  "speedKmh": null,
  "limitKmh": null,
  "geofenceId": null,
  "geofenceName": null,
  "maintenancePlanId": null,
  "maintenancePlanName": null,
  "driverId": null,
  "driverName": null,
  "commandId": null,
  "fuelDropL": null,
  "location": null,
} satisfies TrackingEvent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingEvent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


