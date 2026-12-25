
# TrackingUnassignedDevice

A device that reports but belongs to no vehicle. Its positions are not stored.

## Properties

Name | Type
------------ | -------------
`deviceId` | string
`protocol` | string
`sourceProtocol` | string
`receiverId` | string
`receiverName` | string
`monitoringCenterId` | string
`firstSeenAt` | Date
`lastSeenAt` | Date

## Example

```typescript
import type { TrackingUnassignedDevice } from ''

// TODO: Update the object below with actual values
const example = {
  "deviceId": null,
  "protocol": null,
  "sourceProtocol": null,
  "receiverId": null,
  "receiverName": null,
  "monitoringCenterId": null,
  "firstSeenAt": null,
  "lastSeenAt": null,
} satisfies TrackingUnassignedDevice

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingUnassignedDevice
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


