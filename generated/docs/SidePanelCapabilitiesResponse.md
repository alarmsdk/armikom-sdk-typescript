
# SidePanelCapabilitiesResponse

What the subscriber\'s panel supports; the app hides the rest.

## Properties

Name | Type
------------ | -------------
`protocol` | string
`available` | boolean
`remoteManagementEnabled` | boolean
`canArm` | boolean
`canStayArm` | boolean
`canDisarm` | boolean
`liveStatus` | boolean
`liveZones` | boolean
`canBypassZone` | boolean
`canRenameZone` | boolean
`zoneState` | boolean
`zoneType` | boolean
`detectorType` | boolean
`hasOutputs` | boolean
`canSetOutput` | boolean
`canRenameOutput` | boolean
`hasSensors` | boolean
`canRenameSensor` | boolean
`canEnableSensor` | boolean
`usesPassword` | boolean
`outputsPartitionRestricted` | boolean
`canForceArm` | boolean
`hasDeviceManagement` | boolean

## Example

```typescript
import type { SidePanelCapabilitiesResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "protocol": null,
  "available": null,
  "remoteManagementEnabled": null,
  "canArm": null,
  "canStayArm": null,
  "canDisarm": null,
  "liveStatus": null,
  "liveZones": null,
  "canBypassZone": null,
  "canRenameZone": null,
  "zoneState": null,
  "zoneType": null,
  "detectorType": null,
  "hasOutputs": null,
  "canSetOutput": null,
  "canRenameOutput": null,
  "hasSensors": null,
  "canRenameSensor": null,
  "canEnableSensor": null,
  "usesPassword": null,
  "outputsPartitionRestricted": null,
  "canForceArm": null,
  "hasDeviceManagement": null,
} satisfies SidePanelCapabilitiesResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelCapabilitiesResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


