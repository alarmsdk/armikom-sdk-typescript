
# SidePanelTimingResponse


## Properties

Name | Type
------------ | -------------
`entryDelaySeconds` | number
`exitDelaySeconds` | number
`sirenSeconds` | number
`mainsLossRecordSeconds` | number
`mainsLossReportSeconds` | number
`testIntervalHours` | number
`sensorLostMinutes` | number
`wrongCodeLimit` | number
`wrongCodeLockSeconds` | number
`maxAlarmsPerZone` | number

## Example

```typescript
import type { SidePanelTimingResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "entryDelaySeconds": null,
  "exitDelaySeconds": null,
  "sirenSeconds": null,
  "mainsLossRecordSeconds": null,
  "mainsLossReportSeconds": null,
  "testIntervalHours": null,
  "sensorLostMinutes": null,
  "wrongCodeLimit": null,
  "wrongCodeLockSeconds": null,
  "maxAlarmsPerZone": null,
} satisfies SidePanelTimingResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelTimingResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


