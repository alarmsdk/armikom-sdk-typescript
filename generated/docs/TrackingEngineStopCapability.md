
# TrackingEngineStopCapability

Whether the engine can be stopped remotely, and what is missing when it cannot.

## Properties

Name | Type
------------ | -------------
`enabled` | boolean
`serverEnabled` | boolean
`stopMayBeInEffect` | boolean
`installationEnabled` | boolean
`sideEnabled` | boolean
`assetEnabled` | boolean
`userEnabled` | boolean
`supported` | boolean
`unsupportedReason` | string

## Example

```typescript
import type { TrackingEngineStopCapability } from ''

// TODO: Update the object below with actual values
const example = {
  "enabled": null,
  "serverEnabled": null,
  "stopMayBeInEffect": null,
  "installationEnabled": null,
  "sideEnabled": null,
  "assetEnabled": null,
  "userEnabled": null,
  "supported": null,
  "unsupportedReason": null,
} satisfies TrackingEngineStopCapability

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingEngineStopCapability
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


