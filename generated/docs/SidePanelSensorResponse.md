
# SidePanelSensorResponse


## Properties

Name | Type
------------ | -------------
`position` | number
`subId` | string
`name` | string
`type` | string
`voice` | string
`area` | number
`enabled` | boolean
`batteryBars` | number
`signalBars` | number
`batteryRaw` | number
`signalRaw` | number

## Example

```typescript
import type { SidePanelSensorResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "position": null,
  "subId": null,
  "name": null,
  "type": null,
  "voice": null,
  "area": null,
  "enabled": null,
  "batteryBars": null,
  "signalBars": null,
  "batteryRaw": null,
  "signalRaw": null,
} satisfies SidePanelSensorResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelSensorResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


