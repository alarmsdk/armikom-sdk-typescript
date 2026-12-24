
# SidePanelLatencyResponse


## Properties

Name | Type
------------ | -------------
`within500Ms` | number
`within1S` | number
`within3S` | number
`within10S` | number
`over10S` | number

## Example

```typescript
import type { SidePanelLatencyResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "within500Ms": null,
  "within1S": null,
  "within3S": null,
  "within10S": null,
  "over10S": null,
} satisfies SidePanelLatencyResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelLatencyResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


