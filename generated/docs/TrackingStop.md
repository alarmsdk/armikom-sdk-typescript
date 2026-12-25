
# TrackingStop


## Properties

Name | Type
------------ | -------------
`id` | string
`assetId` | string
`startedAt` | Date
`endedAt` | Date
`ongoing` | boolean
`durationS` | number
`idleS` | number
`location` | [TrackingPoint](TrackingPoint.md)
`address` | string

## Example

```typescript
import type { TrackingStop } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "assetId": null,
  "startedAt": null,
  "endedAt": null,
  "ongoing": null,
  "durationS": null,
  "idleS": null,
  "location": null,
  "address": null,
} satisfies TrackingStop

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingStop
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


