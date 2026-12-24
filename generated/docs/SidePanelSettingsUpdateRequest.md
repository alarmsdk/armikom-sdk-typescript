
# SidePanelSettingsUpdateRequest

A partial change: a section or field left out keeps its value. Applied as a whole or not at all. At most 16 changes, where general, timing, wifi, lte and localAccess count as one each and every partition, zone and deleted zone as one.

## Properties

Name | Type
------------ | -------------
`baseRevision` | number
`general` | [SidePanelGeneralSettingsUpdate](SidePanelGeneralSettingsUpdate.md)
`timing` | [SidePanelTimingUpdate](SidePanelTimingUpdate.md)
`partitions` | [Array&lt;SidePanelPartitionSettingsUpdate&gt;](SidePanelPartitionSettingsUpdate.md)
`zones` | [Array&lt;SidePanelZoneSettingsUpdate&gt;](SidePanelZoneSettingsUpdate.md)
`deleteZones` | Array&lt;number&gt;
`wifi` | [SidePanelWifiUpdate](SidePanelWifiUpdate.md)
`lte` | [SidePanelLteUpdate](SidePanelLteUpdate.md)
`localAccess` | [SidePanelLocalAccessUpdate](SidePanelLocalAccessUpdate.md)

## Example

```typescript
import type { SidePanelSettingsUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "baseRevision": null,
  "general": null,
  "timing": null,
  "partitions": null,
  "zones": null,
  "deleteZones": null,
  "wifi": null,
  "lte": null,
  "localAccess": null,
} satisfies SidePanelSettingsUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelSettingsUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


