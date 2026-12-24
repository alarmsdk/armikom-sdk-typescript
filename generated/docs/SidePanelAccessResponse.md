
# SidePanelAccessResponse

Technician access: open until handover, afterwards only for the time the customer grants.

## Properties

Name | Type
------------ | -------------
`handedOver` | boolean
`technicianAllowed` | boolean
`technicianRemainingSeconds` | number

## Example

```typescript
import type { SidePanelAccessResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "handedOver": null,
  "technicianAllowed": null,
  "technicianRemainingSeconds": null,
} satisfies SidePanelAccessResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelAccessResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


