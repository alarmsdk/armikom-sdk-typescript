
# SidePanelSettingsUpdateResponse

Result of a change to the panel\'s settings, users or sensors.

## Properties

Name | Type
------------ | -------------
`revision` | number
`assignedNo` | number
`integrationKey` | string

## Example

```typescript
import type { SidePanelSettingsUpdateResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "revision": null,
  "assignedNo": null,
  "integrationKey": null,
} satisfies SidePanelSettingsUpdateResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelSettingsUpdateResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


