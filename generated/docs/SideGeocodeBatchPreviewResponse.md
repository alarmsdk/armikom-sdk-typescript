
# SideGeocodeBatchPreviewResponse


## Properties

Name | Type
------------ | -------------
`providerAvailable` | boolean
`requestedCount` | number
`alreadySetCount` | number
`addressInsufficientCount` | number
`lookupCount` | number
`pendingSideIds` | Array&lt;string&gt;

## Example

```typescript
import type { SideGeocodeBatchPreviewResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "providerAvailable": null,
  "requestedCount": null,
  "alreadySetCount": null,
  "addressInsufficientCount": null,
  "lookupCount": null,
  "pendingSideIds": null,
} satisfies SideGeocodeBatchPreviewResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideGeocodeBatchPreviewResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


