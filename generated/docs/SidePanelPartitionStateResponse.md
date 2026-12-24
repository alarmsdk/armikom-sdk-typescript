
# SidePanelPartitionStateResponse


## Properties

Name | Type
------------ | -------------
`partitionNo` | number
`name` | string
`state` | [SidePanelArmState](SidePanelArmState.md)
`armingTo` | [SidePanelArmState](SidePanelArmState.md)
`phase` | [SidePanelPhase](SidePanelPhase.md)
`delayRemainingSeconds` | number
`ready` | boolean
`openZones` | Array&lt;number&gt;
`alarmZones` | Array&lt;number&gt;

## Example

```typescript
import type { SidePanelPartitionStateResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "partitionNo": null,
  "name": null,
  "state": null,
  "armingTo": null,
  "phase": null,
  "delayRemainingSeconds": null,
  "ready": null,
  "openZones": null,
  "alarmZones": null,
} satisfies SidePanelPartitionStateResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelPartitionStateResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


