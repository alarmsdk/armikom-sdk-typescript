
# SidePanelEventResponse


## Properties

Name | Type
------------ | -------------
`id` | number
`kind` | string
`at` | Date
`receivedAt` | Date
`code` | string
`partitionNo` | number
`zoneNo` | number
`zoneName` | string
`sensorNo` | number
`actor` | [SidePanelEventActorResponse](SidePanelEventActorResponse.md)
`detail` | string

## Example

```typescript
import type { SidePanelEventResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "kind": null,
  "at": null,
  "receivedAt": null,
  "code": null,
  "partitionNo": null,
  "zoneNo": null,
  "zoneName": null,
  "sensorNo": null,
  "actor": null,
  "detail": null,
} satisfies SidePanelEventResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelEventResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


