
# TrackingBoundingBox

Part of the map: south-west and north-east corner.

## Properties

Name | Type
------------ | -------------
`minLon` | number
`minLat` | number
`maxLon` | number
`maxLat` | number

## Example

```typescript
import type { TrackingBoundingBox } from ''

// TODO: Update the object below with actual values
const example = {
  "minLon": null,
  "minLat": null,
  "maxLon": null,
  "maxLat": null,
} satisfies TrackingBoundingBox

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingBoundingBox
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


