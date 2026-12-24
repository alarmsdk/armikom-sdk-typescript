
# SidePanelSettingsResponse

Settings as the panel last reported them. Codes and passwords are never returned, only whether they are set.

## Properties

Name | Type
------------ | -------------
`revision` | number
`updatedAt` | Date
`name` | string
`language` | string
`timeZone` | string
`handedOver` | boolean
`timing` | [SidePanelTimingResponse](SidePanelTimingResponse.md)
`partitions` | [Array&lt;SidePanelPartitionSettingsResponse&gt;](SidePanelPartitionSettingsResponse.md)
`zones` | [Array&lt;SidePanelZoneSettingsResponse&gt;](SidePanelZoneSettingsResponse.md)
`sensors` | [Array&lt;SidePanelSensorSettingsResponse&gt;](SidePanelSensorSettingsResponse.md)
`users` | [Array&lt;SidePanelUserResponse&gt;](SidePanelUserResponse.md)
`network` | [SidePanelNetworkResponse](SidePanelNetworkResponse.md)
`localAccess` | [SidePanelLocalAccessResponse](SidePanelLocalAccessResponse.md)

## Example

```typescript
import type { SidePanelSettingsResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "revision": null,
  "updatedAt": null,
  "name": null,
  "language": null,
  "timeZone": null,
  "handedOver": null,
  "timing": null,
  "partitions": null,
  "zones": null,
  "sensors": null,
  "users": null,
  "network": null,
  "localAccess": null,
} satisfies SidePanelSettingsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelSettingsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


