
# TrackingSideSettings

A subscriber\'s tracking settings.

## Properties

Name | Type
------------ | -------------
`enabled` | boolean
`engineStopEnabled` | boolean
`timeZone` | string
`speedLimitKmh` | number
`silentAfterMinutes` | number
`idleAfterMinutes` | number
`workingHours` | [TrackingSchedule](TrackingSchedule.md)
`disabledKinds` | Array&lt;string&gt;
`engineStopAllowedByServer` | boolean
`sideId` | string
`assetCount` | number
`effective` | [TrackingEffectiveSettings](TrackingEffectiveSettings.md)
`eventKinds` | [Array&lt;TrackingEventKindInfo&gt;](TrackingEventKindInfo.md)
`updatedAt` | Date

## Example

```typescript
import type { TrackingSideSettings } from ''

// TODO: Update the object below with actual values
const example = {
  "enabled": null,
  "engineStopEnabled": null,
  "timeZone": null,
  "speedLimitKmh": null,
  "silentAfterMinutes": null,
  "idleAfterMinutes": null,
  "workingHours": null,
  "disabledKinds": null,
  "engineStopAllowedByServer": null,
  "sideId": null,
  "assetCount": null,
  "effective": null,
  "eventKinds": null,
  "updatedAt": null,
} satisfies TrackingSideSettings

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingSideSettings
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


