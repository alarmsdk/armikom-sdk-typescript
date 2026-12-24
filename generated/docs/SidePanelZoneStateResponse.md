
# SidePanelZoneStateResponse

Live state of a zone; each flag null when the panel does not report it.

## Properties

Name | Type
------------ | -------------
`open` | boolean
`alarm` | boolean
`tamper` | boolean
`fault` | boolean
`lowBattery` | boolean

## Example

```typescript
import type { SidePanelZoneStateResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "open": null,
  "alarm": null,
  "tamper": null,
  "fault": null,
  "lowBattery": null,
} satisfies SidePanelZoneStateResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelZoneStateResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


