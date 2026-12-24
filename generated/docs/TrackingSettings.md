
# TrackingSettings

Settings of the whole installation.

## Properties

Name | Type
------------ | -------------
`enabled` | boolean
`engineStopEnabled` | boolean
`timeZone` | string
`speedLimitKmh` | number
`silentAfterMinutes` | number
`idleAfterMinutes` | number
`cooldownSeconds` | number
`panicCooldownSeconds` | number
`positionRetentionDays` | number
`historyRetentionDays` | number
`mapStyleUrl` | string
`mapStyleDarkUrl` | string
`mapStyleWallUrl` | string
`externalMapSource` | [TrackingExternalMapSource](TrackingExternalMapSource.md)
`engineStopAllowedByServer` | boolean
`eventKinds` | [Array&lt;TrackingEventKindInfo&gt;](TrackingEventKindInfo.md)
`updatedAt` | Date

## Example

```typescript
import type { TrackingSettings } from ''

// TODO: Update the object below with actual values
const example = {
  "enabled": null,
  "engineStopEnabled": null,
  "timeZone": null,
  "speedLimitKmh": null,
  "silentAfterMinutes": null,
  "idleAfterMinutes": null,
  "cooldownSeconds": null,
  "panicCooldownSeconds": null,
  "positionRetentionDays": null,
  "historyRetentionDays": null,
  "mapStyleUrl": null,
  "mapStyleDarkUrl": null,
  "mapStyleWallUrl": null,
  "externalMapSource": null,
  "engineStopAllowedByServer": null,
  "eventKinds": null,
  "updatedAt": null,
} satisfies TrackingSettings

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingSettings
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


