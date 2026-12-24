
# SidePanelPairingRequest


## Properties

Name | Type
------------ | -------------
`durationSeconds` | number
`hardwareId` | string
`installCode` | string
`expectedKind` | string
`name` | string
`zone` | [SidePanelZoneSettingsUpdate](SidePanelZoneSettingsUpdate.md)
`allowDefaultKey` | boolean

## Example

```typescript
import type { SidePanelPairingRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "durationSeconds": null,
  "hardwareId": null,
  "installCode": null,
  "expectedKind": null,
  "name": null,
  "zone": null,
  "allowDefaultKey": null,
} satisfies SidePanelPairingRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelPairingRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


