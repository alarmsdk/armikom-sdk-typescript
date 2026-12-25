
# TrackingFuelSeries

Fuel level of one vehicle over a period. No location.

## Properties

Name | Type
------------ | -------------
`assetId` | string
`hasFuelData` | boolean
`unit` | string
`points` | [Array&lt;TrackingFuelPoint&gt;](TrackingFuelPoint.md)
`changes` | [Array&lt;TrackingFuelChange&gt;](TrackingFuelChange.md)
`consumedL` | number
`distanceM` | number
`litresPer100Km` | number

## Example

```typescript
import type { TrackingFuelSeries } from ''

// TODO: Update the object below with actual values
const example = {
  "assetId": null,
  "hasFuelData": null,
  "unit": null,
  "points": null,
  "changes": null,
  "consumedL": null,
  "distanceM": null,
  "litresPer100Km": null,
} satisfies TrackingFuelSeries

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingFuelSeries
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


