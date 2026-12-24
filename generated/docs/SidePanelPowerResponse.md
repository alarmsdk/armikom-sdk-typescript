
# SidePanelPowerResponse


## Properties

Name | Type
------------ | -------------
`mains` | boolean
`batteryPresent` | boolean
`batteryPercent` | number
`batteryMillivolts` | number
`charging` | boolean
`batteryLow` | boolean
`batteryFault` | boolean

## Example

```typescript
import type { SidePanelPowerResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "mains": null,
  "batteryPresent": null,
  "batteryPercent": null,
  "batteryMillivolts": null,
  "charging": null,
  "batteryLow": null,
  "batteryFault": null,
} satisfies SidePanelPowerResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelPowerResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


