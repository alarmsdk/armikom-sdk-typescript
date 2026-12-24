
# SidePanelSensorSettingsResponse

A paired sensor\'s settings. Its live state is on `GET /panel/device/sensors`.

## Properties

Name | Type
------------ | -------------
`sensorNo` | number
`kind` | string
`name` | string
`zoneNo` | number
`userNo` | number
`enabled` | boolean

## Example

```typescript
import type { SidePanelSensorSettingsResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "sensorNo": null,
  "kind": null,
  "name": null,
  "zoneNo": null,
  "userNo": null,
  "enabled": null,
} satisfies SidePanelSensorSettingsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelSensorSettingsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


