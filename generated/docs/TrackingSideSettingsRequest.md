
# TrackingSideSettingsRequest

Body of `PUT /v1/tracking/sides/{sideId}/settings`. Every field is replaced; null means the installation\'s default.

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

## Example

```typescript
import type { TrackingSideSettingsRequest } from ''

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
} satisfies TrackingSideSettingsRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingSideSettingsRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


