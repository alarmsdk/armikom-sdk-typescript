
# SidePanelStatusResponse


## Properties

Name | Type
------------ | -------------
`state` | string
`isOpen` | boolean
`armType` | string
`areaNo` | number
`source` | string
`phase` | string
`armingTo` | string
`delayRemainingSeconds` | number
`ready` | boolean
`openZones` | Array&lt;number&gt;
`alarmZones` | Array&lt;number&gt;

## Example

```typescript
import type { SidePanelStatusResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "state": null,
  "isOpen": null,
  "armType": null,
  "areaNo": null,
  "source": null,
  "phase": null,
  "armingTo": null,
  "delayRemainingSeconds": null,
  "ready": null,
  "openZones": null,
  "alarmZones": null,
} satisfies SidePanelStatusResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelStatusResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


