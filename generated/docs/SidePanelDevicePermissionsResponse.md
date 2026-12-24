
# SidePanelDevicePermissionsResponse


## Properties

Name | Type
------------ | -------------
`control` | boolean
`bypassZones` | boolean
`edit` | boolean
`install` | boolean
`manageUsers` | boolean
`grantAccess` | boolean
`testSignal` | boolean
`testSiren` | boolean
`restart` | boolean
`needsTechnicianAccess` | boolean

## Example

```typescript
import type { SidePanelDevicePermissionsResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "control": null,
  "bypassZones": null,
  "edit": null,
  "install": null,
  "manageUsers": null,
  "grantAccess": null,
  "testSignal": null,
  "testSiren": null,
  "restart": null,
  "needsTechnicianAccess": null,
} satisfies SidePanelDevicePermissionsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelDevicePermissionsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


