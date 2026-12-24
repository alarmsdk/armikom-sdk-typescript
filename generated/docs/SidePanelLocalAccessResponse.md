
# SidePanelLocalAccessResponse

The panel\'s own web page and local API.

## Properties

Name | Type
------------ | -------------
`webEnabled` | boolean
`integrationEnabled` | boolean
`integrationCanControl` | boolean
`integrationHasKey` | boolean

## Example

```typescript
import type { SidePanelLocalAccessResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "webEnabled": null,
  "integrationEnabled": null,
  "integrationCanControl": null,
  "integrationHasKey": null,
} satisfies SidePanelLocalAccessResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelLocalAccessResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


