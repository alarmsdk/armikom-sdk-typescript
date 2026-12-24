
# SidePanelLinkResponse


## Properties

Name | Type
------------ | -------------
`kind` | [SidePanelLinkKind](SidePanelLinkKind.md)
`status` | [SidePanelLinkStatus](SidePanelLinkStatus.md)
`active` | boolean
`signalDbm` | number
`network` | string
`ipAddress` | string
`error` | string

## Example

```typescript
import type { SidePanelLinkResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "kind": null,
  "status": null,
  "active": null,
  "signalDbm": null,
  "network": null,
  "ipAddress": null,
  "error": null,
} satisfies SidePanelLinkResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelLinkResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


