
# TrackingAppUserChange

One change of an app user\'s rights.

## Properties

Name | Type
------------ | -------------
`canView` | boolean
`canCommand` | boolean
`removed` | boolean
`changedAt` | Date
`changedBy` | [TrackingActor](TrackingActor.md)

## Example

```typescript
import type { TrackingAppUserChange } from ''

// TODO: Update the object below with actual values
const example = {
  "canView": null,
  "canCommand": null,
  "removed": null,
  "changedAt": null,
  "changedBy": null,
} satisfies TrackingAppUserChange

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAppUserChange
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


