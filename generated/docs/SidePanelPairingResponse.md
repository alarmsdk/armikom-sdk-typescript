
# SidePanelPairingResponse


## Properties

Name | Type
------------ | -------------
`active` | boolean
`remainingSeconds` | number
`added` | [Array&lt;SidePanelPairedSensorResponse&gt;](SidePanelPairedSensorResponse.md)

## Example

```typescript
import type { SidePanelPairingResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "active": null,
  "remainingSeconds": null,
  "added": null,
} satisfies SidePanelPairingResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelPairingResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


