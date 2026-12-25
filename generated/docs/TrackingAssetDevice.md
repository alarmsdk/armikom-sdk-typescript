
# TrackingAssetDevice

The device in a vehicle.

## Properties

Name | Type
------------ | -------------
`deviceId` | string
`protocol` | string
`transport` | string
`sourceProtocol` | string
`lastSeenAt` | Date
`online` | boolean
`monitoringCenterMismatch` | boolean

## Example

```typescript
import type { TrackingAssetDevice } from ''

// TODO: Update the object below with actual values
const example = {
  "deviceId": null,
  "protocol": null,
  "transport": null,
  "sourceProtocol": null,
  "lastSeenAt": null,
  "online": null,
  "monitoringCenterMismatch": null,
} satisfies TrackingAssetDevice

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAssetDevice
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


