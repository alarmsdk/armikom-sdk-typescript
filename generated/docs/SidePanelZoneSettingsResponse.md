
# SidePanelZoneSettingsResponse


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
`bypassed` | boolean

## Example

```typescript
import type { SidePanelZoneSettingsResponse } from ''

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
  "bypassed": null,
} satisfies SidePanelZoneSettingsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelZoneSettingsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


