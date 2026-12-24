
# SidePanelZoneSettingsUpdate


## Properties

Name | Type
------------ | -------------
`zoneNo` | number
`name` | string
`type` | [SidePanelZoneType](SidePanelZoneType.md)
`partitionNo` | number
`sensorNo` | number
`activeInStay` | boolean
`followsEntry` | boolean
`chime` | boolean
`silent` | boolean

## Example

```typescript
import type { SidePanelZoneSettingsUpdate } from ''

// TODO: Update the object below with actual values
const example = {
  "zoneNo": null,
  "name": null,
  "type": null,
  "partitionNo": null,
  "sensorNo": null,
  "activeInStay": null,
  "followsEntry": null,
  "chime": null,
  "silent": null,
} satisfies SidePanelZoneSettingsUpdate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelZoneSettingsUpdate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


