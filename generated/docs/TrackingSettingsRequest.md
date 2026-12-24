
# TrackingSettingsRequest

Body of `PUT /v1/tracking/settings`. Every field is replaced; a missing one gets its default.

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

## Example

```typescript
import type { TrackingSettingsRequest } from ''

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
} satisfies TrackingSettingsRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingSettingsRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


