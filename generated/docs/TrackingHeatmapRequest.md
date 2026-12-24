
# TrackingHeatmapRequest

Body of `POST /v1/tracking/heatmap`. The box is not logged; the view is.

## Properties

Name | Type
------------ | -------------
`from` | Date
`to` | Date
`sideId` | string
`groupId` | string
`assetIds` | Array&lt;string&gt;
`source` | string
`bbox` | [TrackingBoundingBox](TrackingBoundingBox.md)

## Example

```typescript
import type { TrackingHeatmapRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "from": null,
  "to": null,
  "sideId": null,
  "groupId": null,
  "assetIds": null,
  "source": null,
  "bbox": null,
} satisfies TrackingHeatmapRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingHeatmapRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


